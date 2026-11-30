/* Single source of truth for the genome datasets table.
   One object per species; `asm` lists that species' assemblies (primary first).
   Accessions verified via the NCBI Datasets API for Tunicata (taxid 7712).
   Consumed by genomes.js, which renders one collapsible row per species. */

window.TUNICATE_GENOMES = {
  // Date this dataset was last refreshed from NCBI/TUNOME (YYYY-MM-DD).
  // Bump this whenever you update the data — it is shown on the page as a
  // staleness cue and reminder to re-run the update (see UPDATING.md).
  updated: "2026-12-01",

  // Optional subtitle shown next to each order's group header (scientific only).
  orderSubtitles: {},

  species: [
    // ===================== ASCIDIACEA · PHLEBOBRANCHIA =====================
    { sp: "Ciona intestinalis", taxid: 7719, family: "Cionidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "ASM1832782v2", acc: "GCA_018327825.2", level: "Chromosome", chrPct: 95.8, size: "140 Mb", year: 2025, ref: "NCBI reference", refseq: "GCF_018327825.1", note: "Genuine Type B (Roscoff). Nanopore + Hi-C, chromosome-level. RefSeq GCF_018327825.1. Hap2 GCA_018327805.2." },
      { n: "v1.0", acc: "GCA_000183065.1", level: "Scaffold", size: "117 Mb", year: 2002, note: "Original DOE JGI draft (Dehal et al. 2002) — the first invertebrate-chordate genome. Sequenced from California animals, i.e. biologically Type A (= C. robusta), but NCBI still files it under C. intestinalis, so it stays here." },
      { n: "ASM5357238v1", acc: "GCA_053572385.1", level: "Scaffold", size: "136 Mb", year: 2025, note: "Additional Kyoto scaffold assembly (Roscoff, Type B; same BioSample as ASM1832782v2)." },
      { n: "kaCioInte3_p1.1", acc: "GCA_055049045.1", level: "Scaffold", size: "164 Mb", year: 2026, note: "Canadian genome platform (Nova Scotia, Type B). Alt haplotype GCA_055048995.1." },
      { n: "ASM5357250v1", acc: "GCA_053572505.1", level: "Scaffold", size: "34 Mb", year: 2025, note: "Kyoto Nanopore/Illumina deposit (Plymouth, Type B); NCBI flags it as “genome length too small” (34 Mb vs the ~120 Mb genome) — partial, not a whole-genome reference." },
    ]},
    { sp: "Ciona robusta", taxid: 1774208, family: "Cionidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "KH", acc: "GCA_000224145.2", level: "Chromosome", chrPct: 67.9, size: "115 Mb", year: 2013, ref: "Community reference", refseq: "GCF_000224145.3", aniseed: true, note: "Classic Kyoto “KH” assembly: NCBI lists it as chromosome-level, but only 67.9% (78 Mb) sits on the 14 chromosomes — the other 37 Mb is in 1,257 unplaced scaffolds (Satou et al. 2019). Type A (formerly filed by NCBI as C. intestinalis; moved to C. robusta, taxid 1774208, by 2026-11). Basis of the KH2012 gene models (the KY21 models are on the GHOST HT assembly). RefSeq GCF_000224145.3 (Annotation Release 104, 2018; still filed under C. intestinalis, taxid 7719) — NCBI has since retired it (“suppressed: superseded by newer assembly for species”, the C. intestinalis reference moved to the Type-B GCF_018327825.1); the record and its files are still served. ANISEED serves the KH2012 gene models (KH “Joined Scaffold”) under C. robusta." },
      { n: "HT (Ghost / KY21)", acc: "GCA_009617815.2", level: "Chromosome", chrPct: 95.6, size: "123 Mb", year: 2019, gm: true, gmUrl: "http://ghost.zool.kyoto-u.ac.jp/download_ht.html", gmLabel: "GHOST", refseq: "GCF_009617815.1", note: "Ghost HT assembly (Satou et al. 2019, Kyoto, PacBio/MECAT, inbred Type-A line) + KY21 gene models — the community C. robusta gene-model reference. On GenBank as ASM961781v2 GCA_009617815.2; the KY21 gene models are only at GHOST. NCBI RefSeq annotation GCF_009617815.1 (GCF_009617815.1-RS_2026_10, released 2026-10-26) is a separate NCBI gene model on this assembly." },
    ]},
    { sp: "Ciona savignyi", taxid: 51511, family: "Cionidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "ASM5413134v1", acc: "GCA_054131345.1", level: "Chromosome", chrPct: 96, size: "201 Mb", year: 2025, ref: "Reference", note: "New chromosome-level assembly (Chinese Academy of Sciences)." },
      { n: "ASM14926v1", acc: "GCA_000149265.1", level: "Scaffold", size: "587 Mb", year: 2004, note: "Classic Broad Institute reference; highly heterozygous, hence the large size." },
      { n: "Csav_2025", acc: "GCA_978045305.1", level: "Scaffold", size: "201 Mb", year: 2026, note: "Scaffold version." },
      { n: "ENS81", resource: { url: "https://www.aniseed.fr/", label: "ANISEED" }, level: "Scaffold", size: "177 Mb", year: null, gm: true, aniseed: true, note: "Ensembl v81 gene models (via ANISEED) — the gene-model reference. Built on the Broad CSAV2.0 assembly (haploid reference haplotype of GCA_000149265.1)." },
    ]},
    { sp: "Ciona edwardsi", taxid: 2079803, family: "Cionidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaCioEdwa1.1", acc: "GCA_988427205.1", level: "Chromosome", chrPct: 86.7, size: "157 Mb", year: 2026, note: "Genoscope, chromosome-level (14 chromosomes; released 2026-10-21)." },
    ]},
    { sp: "Phallusia mammillata", taxid: 59560, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPhaMamm4.hap1.1", acc: "GCA_965637545.1", level: "Chromosome", chrPct: 97.3, size: "240 Mb", year: 2025, ref: "Reference", refseq: "GCF_965637545.1", note: "Sanger ToL, chromosome-level. RefSeq GCF_965637545.1." },
      { n: "kaPhaMamm4.hap2.1", acc: "GCA_965637525.1", level: "Scaffold", size: "251 Mb", year: 2025, note: "Alternate haplotype." },
      { n: "Phmamm_MTP2014", acc: "GCA_003260075.1", level: "Scaffold", size: "234 Mb", year: 2018, gm: true, aniseed: true, note: "CNRS MTP2014 assembly — carries the ANISEED/TUNOME gene model (ANISEED: Phmamm MTP2014, 2018 release)." },
    ]},
    { sp: "Phallusia fumigata", taxid: 395376, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPhaFumi1.1", acc: "GCA_964656945.1", level: "Chromosome", chrPct: 99.7, size: "190 Mb", year: 2025, ref: "Reference", note: "Genoscope, chromosome-level." },
      { n: "Phfumi_MTP2014", acc: "GCA_008931825.1", level: "Scaffold", size: "232 Mb", year: 2019, gm: true, aniseed: true, note: "CNRS MTP2014 assembly — carries the ANISEED/TUNOME gene model (ANISEED: Phfumi MTP2014 transcripts, 2018 genome release)." },
    ]},
    { sp: "Phallusia nigra", taxid: 569429, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPhaNigr1.1", acc: "GCA_990050378.1", level: "Chromosome", chrPct: 99.1, size: "161 Mb", year: 2026, note: "Genoscope (ATLASea), chromosome-level (10 chromosomes; released 2026-10-26)." },
    ]},
    { sp: "Phallusia philippinensis", taxid: 1386347, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "ASM5575519v1", acc: "GCA_055755195.1", level: "Contig", size: "150 Mb", year: 2026, note: "Keio University, contig-level." },
    ]},
    { sp: "Ascidia mentula", taxid: 38561, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaAscMent1.1", acc: "GCA_947561715.1", level: "Chromosome", chrPct: 97.6, size: "197 Mb", year: 2022, ref: "Reference", gm: true, refseq: "GCF_947561715.1", note: "Sanger ToL, chromosome-level. RefSeq GCF_947561715.1. Alt haplotype GCA_947561685.1." },
    ]},
    { sp: "Ascidiella aspersa", taxid: 201961, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaAscAspe10.2", acc: "GCA_963924565.2", level: "Chromosome", chrPct: 99.7, size: "308 Mb", year: 2026, ref: "Reference", refseq: "GCF_963924565.1", note: "Sanger ToL, chromosome-level. RefSeq GCF_963924565.1. Alt haplotype GCA_963924595.2." },
      { n: "ASM5999542v1", acc: "GCA_059995425.1", level: "Contig", size: "305 Mb", year: 2026, gm: true, note: "Keio University, contig-level (released 2026-08-11) \u2014 this is the assembly the TUNOME gene model is built on." },
    ]},
    { sp: "Ascidiella scabra", taxid: 1298853, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaAscScab1.hap1.1", acc: "GCA_966096145.1", level: "Chromosome", chrPct: 96, size: "318 Mb", year: 2025, note: "Sanger ToL. Hap2 GCA_966096775.1." },
    ]},
    { sp: "Ascidia sydneiensis samea", taxid: 79730, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "Asyd_1.0", acc: "GCA_061257785.1", level: "Scaffold", size: "121 Mb", year: 2026, note: "Hiroshima University (T. Ueki), released 2026-08-20. Illumina MiSeq draft from sperm (5,368 scaffolds, scaffold N50 391 kb), BioProject PRJDB35622. Built for the vanabin gene-evolution study of Adi et al. 2026, Zool. Sci. 43(3):227\u2013235 (doi:10.2108/zs250091). Listed here as \u201cassembled, not public\u201d until this GCA appeared." },
    ]},
    // ----- Assembled but not public yet (status:"progress", state:"assembled").
    //       Soka University (M. Nydam) WGS panel, reported 2026. See §5b of UPDATING.md.
    { sp: "Ascidia ceratodes", taxid: 30276, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "543 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Wilmington, CA, USA",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Ascidia virginea", taxid: 1440456, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "369 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "San Diego, CA, USA",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Ascidia zara", taxid: 107392, family: "Ascidiidae", order: "Phlebobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "560 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Ventura, CA, USA",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Corella eumyota", taxid: 431183, family: "Corellidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaCorEumy4.1", acc: "GCA_963082875.1", level: "Chromosome", chrPct: 98.6, size: "129 Mb", year: 2023, ref: "Reference", gm: true, refseq: "GCF_963082875.1", note: "Sanger ToL, chromosome-level. RefSeq GCF_963082875.1. Alt haplotype GCA_963082865.1." },
    ]},
    { sp: "Corella parallelogramma", taxid: 2980201, family: "Corellidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaCorPara1.hap1.1", acc: "GCA_981110275.1", level: "Chromosome", chrPct: 93.9, size: "133 Mb", year: 2026, note: "Sanger ToL. Hap2 GCA_981110325.1." },
    ]},
    { sp: "Perophora annectens", taxid: 2851995, family: "Perophoridae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPerAnne1_p1.2", acc: "GCA_048173355.2", level: "Scaffold", size: "478 Mb", year: 2026, gm: true, note: "Canada's national genome sequencing platform. Version 2 (2026-08-11) is scaffold-level; v1 (2025) was contig-level. Carries the TUNOME gene model. Alt pseudohaplotype GCA_048173345.2 (475 Mb)." },
    ]},
    { sp: "Perophora japonica", taxid: 111868, family: "Perophoridae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPerJapo1.hap1.1", acc: "GCA_988225365.1", level: "Chromosome", chrPct: 99.5, size: "562 Mb", year: 2026, ref: "Reference", note: "Sanger ToL, chromosome-level (17 chromosomes; sampled in the UK). Hap2 GCA_988225275.1." },
      { n: "kaPerJapo1.hap2.1", acc: "GCA_988225275.1", level: "Scaffold", size: "566 Mb", year: 2026, note: "Alternate haplotype." },
    ]},
    { sp: "Diazona violacea", taxid: 2930585, family: "Diazonidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaDiaViol1.hap1.1", acc: "GCA_980750685.1", level: "Chromosome", chrPct: 99.5, size: "153 Mb", year: 2026, note: "Sanger ToL. Hap2 GCA_980751085.1. (Diazonidae, placed in Aplousobranchia; some schemes put it in Phlebobranchia.)" },
    ]},

    // ===================== ASCIDIACEA · STOLIDOBRANCHIA =====================
    { sp: "Styela clava", taxid: 7725, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaStyClav1.hap1.2", acc: "GCA_964204865.2", level: "Chromosome", chrPct: 95.8, size: "377 Mb", year: 2025, ref: "Reference", refseq: "GCF_964204865.1", note: "Sanger ToL, chromosome-level. RefSeq GCF_964204865.1. Hap2 GCA_964204955.2." },
      { n: "ASM1312258v2", acc: "GCA_013122585.2", level: "Scaffold", size: "341 Mb", year: 2021, gm: true, refseq: "GCF_013122585.1", note: "Ocean Univ. China assembly — carries the ANISEED/TUNOME gene model. Its RefSeq GCF_013122585.1 has been retired by NCBI (“suppressed: superseded by newer assembly for species” — the species reference moved to the ToL GCF_964204865.1); the record and its files are still served." },
    ]},
    { sp: "Styela plicata", taxid: 7726, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "Splicata_v2", acc: "GCA_963675895.2", level: "Chromosome", chrPct: 93.6, size: "419 Mb", year: 2024, gm: true, note: "Univ. de Barcelona, chromosome-level." },
    ]},
    { sp: "Halocynthia roretzi", taxid: 7729, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "Harore_MTP2014", acc: "GCA_013436055.1", level: "Scaffold", size: "120 Mb", year: 2020, gm: true, aniseed: true, note: "CNRS MTP2014, scaffold-level. Classic developmental model (sea pineapple). Carries the ANISEED/TUNOME gene model (ANISEED: Harore MTP2014, 2018 release)." },
    ]},
    { sp: "Halocynthia aurantium", taxid: 254849, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "Haaura_MTP2014", acc: "GCA_013436065.1", level: "Scaffold", size: "128 Mb", year: 2020, gm: true, aniseed: true, note: "CNRS MTP2014, scaffold-level (sea peach). Carries the ANISEED/TUNOME gene model (ANISEED: Haaura MTP2014, 2018 genome release)." },
    ]},
    { sp: "Halocynthia papillosa", taxid: 201963, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaHalPapi5.1", acc: "GCA_965234635.1", level: "Chromosome", chrPct: 88.9, size: "152 Mb", year: 2025, gm: true, note: "Genoscope, chromosome-level (red sea squirt)." },
    ]},
    { sp: "Boltenia villosa", taxid: 63515, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "ASM3147184v1", acc: "GCA_031471845.1", level: "Scaffold", size: "334 Mb", year: 2023, gm: true, note: "Iridian Genomes, scaffold-level (spiny/hairy sea squirt)." },
    ]},
    { sp: "Pyura microcosmus", taxid: 1206975, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPyuMicr1.1", acc: "GCA_984895145.1", level: "Chromosome", chrPct: 79, size: "760 Mb", year: 2026, note: "Genoscope, chromosome-level. Alt haplotype GCA_984901695.1." },
    ]},
    { sp: "Microcosmus claudicans", taxid: 341087, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaMicClau1.1", acc: "GCA_982557775.1", level: "Chromosome", chrPct: 98.6, size: "394 Mb", year: 2026, note: "Genoscope, chromosome-level." },
    ]},
    { sp: "Microcosmus squamiger", taxid: 439822, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaMicSqua1.1", acc: "GCA_977109195.1", level: "Chromosome", chrPct: 98.2, size: "189 Mb", year: 2025, note: "NBIS Sweden, chromosome-level." },
      { n: "Soka WGS", unpublished: true, share: "author", size: "~236 Mb", year: null,
        note: "Assembled at Soka University (M. Nydam) but not in a public archive \u2014 available from the author. Reported 2026 (project announced 2022); sampled at San Diego, CA, USA. No chromosome-scale assembly, no gene models deposited." },
    ]},
    { sp: "Microcosmus polymorphus", taxid: 521046, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "—", acc: "GCA_981691995.1", level: "Chromosome", chrPct: 94.8, size: "321 Mb", year: 2026, note: "Univ. of Bari, chromosome-level." },
    ]},
    // ----- Assembled but not public yet (status:"progress", state:"assembled").
    //       Soka University (M. Nydam) WGS panel, reported 2026. See §5b of UPDATING.md.
    { sp: "Herdmania pallida", taxid: 2790521, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "402 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Miami, FL, USA",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Pyura haustor", taxid: 323292, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "827 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "San Juan Island, WA, USA",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Pyura herdmani", taxid: 1050967, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "426 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Port Elizabeth, South Africa",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Pyura mirabilis", taxid: 111863, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "378 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Shaw Island, WA, USA",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Pyura praeputialis", taxid: 388589, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "362 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Botany Bay, Australia",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Pyura vittata", taxid: 107387, family: "Pyuridae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "242 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Puerto Rico",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Botryllus schlosseri", taxid: 30301, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "Bs_hap1", acc: "GCA_051294905.1", level: "Chromosome", chrPct: 96.8, size: "496 Mb", year: 2025, ref: "Reference", gm: true, gmUrl: "https://octopus.obs-vlfr.fr/public/Botryllus_genome/index.html", gmLabel: "OCTOPUS", links: [{ url: "https://gigadb.org/dataset/102718", label: "GigaDB" }], refseq: "GCF_051294905.1", note: "CNRS/Sorbonne, chromosome-level — clade A1 (clone E*), 16 chromosomes, 22,275 protein-coding genes / 30,813 isoforms, BUSCO 91.6% (De Thier et al. 2025, GigaScience 14:giaf097). Golden star tunicate — regeneration/allorecognition model. RefSeq GCF_051294905.1. Hap2 GCA_051294915.1. Gene models come from OCTOPUS (CNRS Villefranche), which serves FASTA + GFF3 for hap1, hap2 and the primary assembly, plus the NOVOPlasty mitochondrial genome. The paper's GigaDB dataset (doi:10.5524/102718) holds the hap1, hap2 and collapsed assemblies with their GFF3 annotations, CDS/protein FASTA, repeat annotations and BUSCO results in one place." },
      { n: "kaBotSchl7_p1.1", acc: "GCA_059910395.1", level: "Contig", size: "557 Mb", year: 2026, note: "Canada's national genome sequencing platform (HiFi/hifiasm), contig-level. Alt pseudohaplotype GCA_059910365.1 (420 Mb)." },
      { n: "SU_Bsch", acc: "GCA_062068092.1", level: "Scaffold", size: "673 Mb", year: 2026, note: "Stanford University, PacBio Sequel IIe (released 2026-10-29; BioProject PRJNA1246227). Same isolate 356a (Monterey Bay, CA) as the 2013 Stanford assembly; 2,040 scaffolds, scaffold N50 1.1 Mb. No RefSeq annotation yet." },
      { n: "356a-chromosome-assembly", acc: "GCA_000444245.1", level: "Scaffold", size: "580 Mb", year: 2013, gm: true, aniseed: true, note: "Original Stanford assembly (the classic colonial-model reference). Despite the name, NCBI classifies it as scaffold-level. Carries the ANISEED/TUNOME gene model — ANISEED serves the chromosome-scale “botznik-chr” fasta of this 2013 release." },
    ]},
    { sp: "Botrylloides diegensis", taxid: 62933, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaBotDieg1.hap1.1", acc: "GCA_986708585.1", level: "Chromosome", chrPct: 82.1, size: "206 Mb", year: 2026, note: "Sanger ToL, chromosome-level (released 2026-08-22). Hap2 GCA_986708515.1." },
      { n: "kaBotDieg1.hap2.1", acc: "GCA_986708515.1", level: "Scaffold", size: "175 Mb", year: 2026, note: "Alternate haplotype of kaBotDieg1 (Sanger ToL, released 2026-09-01)." },
      { n: "kaBotDieg4.1", acc: "GCA_982130965.1", level: "Chromosome", chrPct: 81, size: "203 Mb", year: 2026, note: "Genoscope, chromosome-level (chain tunicate)." },
      { n: "Soka WGS", unpublished: true, share: "author", year: 2021,
        resource: { url: "https://www.ncbi.nlm.nih.gov/sra/SRR40088050", label: "SRA reads" },
        note: "Sequenced at Soka University (M. Nydam) for the botryllid phylogenomics of Nydam et al. 2021 (Sci. Rep. 11:8351); sampled at Port Nelson, New Zealand on 2012-04-01. The raw reads went public on 2026-08-04 under BioProject PRJNA1507425 \u2014 run SRR40088050, 13.3 Gb of Illumina HiSeq 2500 WGS from zooid tissue \u2014 but the assembly itself is not archived: available from the author." },
    ]},
    { sp: "Botrylloides violaceus", taxid: 581057, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "—", acc: "GCA_981691465.1", level: "Chromosome", chrPct: 91.5, size: "129 Mb", year: 2026, ref: "Reference", note: "Univ. of Bari, chromosome-level." },
      { n: "kaBotViol2_p1.2", acc: "GCA_047301215.2", level: "Scaffold", size: "237 Mb", year: 2026, note: "Canada's national genome sequencing platform (HiFi/hifiasm). Version 2 (2026-08-11) is scaffold-level; v1 (2025) was contig-level, 246 Mb. Alt pseudohaplotype GCA_047301245.2 (249 Mb)." },
      { n: "ASM3041233v1", acc: "GCA_030412335.1", level: "Scaffold", size: "121 Mb", year: 2023, gm: true, note: "Cal Poly assembly — carries the TUNOME gene model." },
      { n: "Soka WGS", unpublished: true, share: "author", year: 2021,
        resource: { url: "https://www.ncbi.nlm.nih.gov/sra/SRR40088052", label: "SRA reads" },
        note: "Sequenced at Soka University (M. Nydam) for the botryllid phylogenomics of Nydam et al. 2021 (Sci. Rep. 11:8351); sampled at Asamushi, Japan on 2009-06-07. The raw reads went public on 2026-08-04 under BioProject PRJNA1507425 \u2014 run SRR40088052, 18.7 Gb of Illumina HiSeq 2500 WGS from zooid tissue \u2014 but the assembly itself is not archived: available from the author." },
    ]},
    { sp: "Botrylloides israeliense", taxid: 2057147, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaBotIsra2.hap2", acc: "GCA_979627895.1", level: "Chromosome", chrPct: 98.9, size: "370 Mb", year: 2026, note: "Leibniz-IZW, chromosome-level." },
      { n: "kaBotIsra2.hap1", acc: "GCA_979628125.1", level: "Chromosome", chrPct: 98.7, size: "377 Mb", year: 2026, note: "Haplotype 1." },
    ]},
    { sp: "Polycarpa mamillaris", taxid: 2170621, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPolMami1.hap2.1", acc: "GCA_965278745.1", level: "Chromosome", chrPct: 88.4, size: "690 Mb", year: 2025, gm: true, note: "Sanger ToL." },
      { n: "kaPolMami1.hap1.1", acc: "GCA_965278815.1", level: "Chromosome", chrPct: 87.9, size: "697 Mb", year: 2025, note: "Haplotype 1." },
    ]},
    { sp: "Polycarpa errans", taxid: 3103313, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPolErra1.1", acc: "GCA_984930155.1", level: "Chromosome", chrPct: 95.4, size: "912 Mb", year: 2026, note: "Genoscope, chromosome-level." },
    ]},
    { sp: "Asterocarpa humilis", taxid: 1273101, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaAstHumi1.hap1.1", acc: "GCA_965654205.1", level: "Chromosome", chrPct: 99.7, size: "313 Mb", year: 2025, note: "Sanger ToL. Compass sea squirt. Hap2 GCA_965654265.1." },
    ]},
    { sp: "Symplegma brakenhielmi", taxid: 1656920, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "—", acc: "GCA_981692185.1", level: "Chromosome", chrPct: 95.6, size: "562 Mb", year: 2026, note: "Univ. of Bari, chromosome-level." },
      { n: "Soka WGS", unpublished: true, share: "author", year: 2021,
        resource: { url: "https://www.ncbi.nlm.nih.gov/sra/SRR40088048", label: "SRA reads" },
        note: "Sequenced at Soka University (M. Nydam) for the botryllid phylogenomics of Nydam et al. 2021 (Sci. Rep. 11:8351); sampled at Bocas del Toro, Panama on 2017-07-01. The raw reads went public on 2026-08-04 under BioProject PRJNA1507425 \u2014 run SRR40088048, 9.3 Gb of Illumina HiSeq 2500 WGS from zooid tissue \u2014 but the assembly itself is not archived: available from the author. The SRA sample is registered under the open name \u201cSymplegma sp.\u201d, so a search on the species name does not find it." },
    ]},
    { sp: "Distomus variolosus", taxid: 581068, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaDisVari1.1", acc: "GCA_984577845.1", level: "Chromosome", chrPct: 97.3, size: "839 Mb", year: 2026, note: "Genoscope, chromosome-level." },
    ]},
    // ----- Assembled but not public yet (status:"progress", state:"assembled").
    //       Soka University (M. Nydam) WGS panel, reported 2026. See §5b of UPDATING.md.
    { sp: "Botrylloides praelongus", taxid: 1069392, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2021,
        level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Shizugawa, Japan",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam",
        pub: [
          { label: "Nydam et al. 2021, Sci. Rep. 11:8351", url: "https://doi.org/10.1038/s41598-021-87255-2" },
          { label: "SRA reads SRR40088051", url: "https://www.ncbi.nlm.nih.gov/sra/SRR40088051" },
        ],
        note: "Sequenced for the botryllid phylogenomics of Nydam et al. 2021 \u2014 the BioProject carries that paper's title. The raw reads became public on 2026-08-04 (SRA BioProject PRJNA1507425, \"raw reads for seven sequenced whole genomes\"): run SRR40088051, 17.7 Gb of Illumina HiSeq 2500 WGS from zooid tissue collected 2009-06-30. The assembly itself is not archived, and the author will share it on request." } },
    { sp: "Botrylloides frankovichi", id: "Bfrankovichi", family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2021,
        level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Barnes Key, FL, USA",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam",
        pub: [
          { label: "Nydam et al. 2021, Sci. Rep. 11:8351", url: "https://doi.org/10.1038/s41598-021-87255-2" },
          { label: "SRA reads SRR40088053", url: "https://www.ncbi.nlm.nih.gov/sra/SRR40088053" },
        ],
        note: "Sequenced for the botryllid phylogenomics of Nydam et al. 2021 \u2014 the BioProject carries that paper's title. The raw reads became public on 2026-08-04 (SRA BioProject PRJNA1507425, \"raw reads for seven sequenced whole genomes\"): run SRR40088053, 15.6 Gb of Illumina HiSeq 2500 WGS from zooid tissue collected 1999-10-01. The assembly itself is not archived, and the author will share it on request. The SRA sample is registered under the interim name \u201cBotrylloides sp. f MLN-2022\u201d." } },
    { sp: "Botryllus horridus", taxid: 2719302, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2021,
        level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Miura, Japan",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam",
        pub: [
          { label: "Nydam et al. 2021, Sci. Rep. 11:8351", url: "https://doi.org/10.1038/s41598-021-87255-2" },
          { label: "SRA reads SRR40088049", url: "https://www.ncbi.nlm.nih.gov/sra/SRR40088049" },
        ],
        note: "Sequenced for the botryllid phylogenomics of Nydam et al. 2021 \u2014 the BioProject carries that paper's title. The raw reads became public on 2026-08-04 (SRA BioProject PRJNA1507425, \"raw reads for seven sequenced whole genomes\"): run SRR40088049, 17.7 Gb of Illumina HiSeq 2500 WGS from zooid tissue collected 2009-07-16. The assembly itself is not archived, and the author will share it on request." } },
    { sp: "Botryllus gaiae", taxid: 2040467, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2021,
        level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Falmouth, United Kingdom",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam",
        pub: [
          { label: "Nydam et al. 2021, Sci. Rep. 11:8351", url: "https://doi.org/10.1038/s41598-021-87255-2" },
          { label: "SRA reads SRR40088047", url: "https://www.ncbi.nlm.nih.gov/sra/SRR40088047" },
        ],
        note: "Sequenced for the botryllid phylogenomics of Nydam et al. 2021 \u2014 the BioProject carries that paper's title. The raw reads became public on 2026-08-04 (SRA BioProject PRJNA1507425, \"raw reads for seven sequenced whole genomes\"): run SRR40088047, 29.1 Gb of Illumina HiSeq 2500 WGS from zooid tissue collected 2015-05-30. The assembly itself is not archived, and the author will share it on request." } },

    // ----- Sequencing in progress (no genome yet). status:"progress" → red name,
    //       excluded from assembly/species counts, expands to show contact. asm: [].
    //       See §5b of UPDATING.md.
    { sp: "Polyandrocarpa zorritensis", taxid: 581059, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { year: 2026, contact: "Stefano Tiozzo", institution: "CNRS – Sorbonne University", country: "France" } },
    { sp: "Molgula appendiculata", id: "Mappendiculata", family: "Molgulidae", order: "Stolidobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { year: 2026, contact: "Sébastien Darras", institution: "CNRS – Sorbonne University", country: "France" } },

    // ===================== ASCIDIACEA · APLOUSOBRANCHIA =====================
    { sp: "Aplidium turbinatum", taxid: 2771288, family: "Polyclinidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaAplTurb1.1", acc: "GCA_918807975.1", level: "Chromosome", chrPct: 99.9, size: "606 Mb", year: 2021, ref: "Reference", gm: true, refseq: "GCF_918807975.1", note: "Sanger ToL, chromosome-level. RefSeq GCF_918807975.1. Alt haplotype GCA_918843895.1." },
    ]},
    { sp: "Aplidium pallidum", taxid: 2980188, family: "Polyclinidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaAplPall1.1", acc: "GCA_974891035.1", level: "Chromosome", chrPct: 99.9, size: "808 Mb", year: 2025, note: "Sanger ToL. Alt haplotype GCA_965669705.1." },
    ]},
    { sp: "Aplidium elegans", taxid: 286151, family: "Polyclinidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaAplEleg1.1", acc: "GCA_978019705.1", level: "Chromosome", chrPct: 96.6, size: "560 Mb", year: 2026, note: "Genoscope, chromosome-level (sea strawberry)." },
    ]},
    { sp: "Polyclinum aurantium", taxid: 201966, family: "Polyclinidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPolAura3.1", acc: "GCA_986268195.1", level: "Chromosome", chrPct: 99.2, size: "257 Mb", year: 2026, note: "Genoscope, chromosome-level." },
    ]},
    { sp: "Clavelina sabbadini", taxid: 2907997, family: "Clavelinidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaClaSabb1.1", acc: "GCA_990133625.1", level: "Chromosome", chrPct: 97.4, size: "158 Mb", year: 2026, note: "Genoscope / ATLASea, chromosome-level (PacBio HiFi + Arima Hi-C, released 2026-11-04), 9 chromosomes; Mediterranean Sea. No RefSeq annotation yet." },
    ]},
    { sp: "Clavelina lepadiformis", taxid: 159417, family: "Clavelinidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaClaLepa1.1", acc: "GCA_947623445.1", level: "Chromosome", chrPct: 98.6, size: "210 Mb", year: 2022, ref: "Reference", refseq: "GCF_947623445.1", note: "Sanger ToL, chromosome-level. Light-bulb sea squirt. RefSeq GCF_947623445.1. Alt haplotype GCA_947623165.1." },
      { n: "kaClaLepa18-hap1.2", acc: "GCA_982319195.2", level: "Chromosome", chrPct: 91.8, size: "194 Mb", year: 2026, note: "NBIS (Sweden), 9 chromosomes. Hap2 kaClaLepa18-hap2.2 GCA_982319175.2 (219 Mb, 84.6% anchored). Both haplotypes re-versioned by NCBI 2026-11-16/17 (.1 → .2; level and size unchanged)." },
      { n: "Cllepa_BANY2021", acc: "GCA_961645235.1", level: "Contig", size: "234 Mb", year: 2024, gm: true, note: "CNRS contig assembly (with GCA_963966165.1 — likely two cryptic species). Carries the ANISEED/TUNOME gene model." },
    ]},
    { sp: "Pycnoclavella producta", taxid: 439819, family: "Clavelinidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaClaProd1.hap1.1", acc: "GCA_966112915.1", level: "Chromosome", chrPct: 99.5, size: "531 Mb", year: 2025, note: "Sanger ToL. Hap2 GCA_966096445.1." },
    ]},
    { sp: "Didemnum vexillum", taxid: 516032, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaDidVexi2", acc: "GCA_965643705.1", level: "Chromosome", chrPct: 99.7, size: "829 Mb", year: 2025, note: "Genoscope, chromosome-level. Carpet sea squirt — notorious invasive species." },
    ]},
    { sp: "Didemnum molle", taxid: 322843, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaDidMoll1.1", acc: "GCA_977014785.1", level: "Contig", size: "879 Mb", year: 2025, note: "Sanger ToL, contig-level. Green urn sea squirt. Alt haplotype GCA_977014865.1." },
    ]},
    { sp: "Didemnum sp. BOLD:AEE0286", taxid: 3693455, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaDidAEE0286_p1.1", acc: "GCA_059996005.1", level: "Scaffold", size: "421 Mb", year: 2026, note: "Canada\u2019s national genome sequencing platform \u2014 the white leather ascidian, not yet named to species (BOLD BIN AEE0286). Alt pseudohaplotype GCA_059995945.1 (701 Mb)." },
    ]},
    { sp: "Diplosoma listerianum", taxid: 168635, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaDipList1.hap1.1", acc: "GCA_965643625.1", level: "Chromosome", chrPct: 98.8, size: "289 Mb", year: 2025, note: "Sanger ToL. Hap2 GCA_965643605.1." },
      { n: "Soka WGS", unpublished: true, share: "author", size: "~1,199 Mb", year: null,
        note: "Assembled at Soka University (M. Nydam) but not in a public archive \u2014 available from the author. Reported 2026 (project announced 2022); sampled at Long Beach, CA, USA. No chromosome-scale assembly, no gene models deposited." },
    ]},
    { sp: "Diplosoma virens", taxid: 322858, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaDipVire1.1", acc: "GCA_963680785.1", level: "Chromosome", chrPct: 96.3, size: "936 Mb", year: 2023, gm: true, note: "Sanger ToL. Alt haplotype GCA_963680775.1." },
    ]},
    { sp: "Diplosoma spongiforme", taxid: 286194, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaDipSpon1.hap1.1", acc: "GCA_982093745.1", level: "Chromosome", chrPct: 96.5, size: "435 Mb", year: 2026, note: "Sanger ToL. Hap2 GCA_982093785.1." },
    ]},
    { sp: "Trididemnum clinides", taxid: 641091, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaTriClin1.2", acc: "GCA_963675345.2", level: "Chromosome", chrPct: 99.9, size: "887 Mb", year: 2026, gm: true, note: "Sanger ToL. Alt haplotype GCA_963675475.2." },
    ]},
    { sp: "Trididemnum nubilum", taxid: 644239, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaTriNubi1.1", acc: "GCA_963965965.1", level: "Chromosome", chrPct: 95.7, size: "1.05 Gb", year: 2024, gm: true, note: "Sanger ToL. Alt haplotype GCA_963965985.1." },
    ]},
    { sp: "Trididemnum miniatum", taxid: 1128088, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaTriMini1.1", acc: "GCA_964006365.1", level: "Chromosome", chrPct: 98.5, size: "625 Mb", year: 2024, gm: true, note: "Sanger ToL. Alt haplotype GCA_964006535.1." },
    ]},
    // ----- Assembled but not public yet (status:"progress", state:"assembled").
    //       Soka University (M. Nydam) WGS panel, reported 2026. See §5b of UPDATING.md.
    { sp: "Didemnum fragile", taxid: 1874387, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "1,194 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Cook's Bay, Moorea, French Polynesia",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Didemnum ligulum", taxid: 1089460, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "954 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Moorea, French Polynesia",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Didemnum perlucidum", taxid: 1157906, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "891 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "St. Petersburg, FL, USA",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Lissoclinum verrilli", taxid: 1292098, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "1,163 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Miami, FL, USA",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Trididemnum cf. savignii", id: "Tcfsavignii", family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026, since: 2022,
        size: "1,729 Mb", level: "No chromosome-scale assembly", gm: "None deposited",
        site: "Off the coast of Campeche, Mexico",
        contact: "Marie Nydam", institution: "Soka University", country: "USA",
        url: "https://www.soka.edu/about/faculty-staff/marie-nydam" } },
    { sp: "Lissoclinum perforatum", taxid: 1774210, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaLisPerf1.1", acc: "GCA_977071135.1", level: "Chromosome", chrPct: 99.8, size: "383 Mb", year: 2025, note: "Genoscope, chromosome-level." },
    ]},
    { sp: "Polysyncraton lacazei", taxid: 286208, family: "Didemnidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaPolLaca1.1", acc: "GCA_987201245.1", level: "Chromosome", chrPct: 92.9, size: "773 Mb", year: 2026, note: "Genoscope, chromosome-level (23 chromosomes)." },
    ]},
    { sp: "Distaplia bermudensis", taxid: 1917237, family: "Holozoidae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaDisBerm", acc: "GCA_981692175.1", level: "Chromosome", chrPct: 99.6, size: "446 Mb", year: 2026, note: "Univ. of Bari, chromosome-level." },
    ]},
    { sp: "Cystodytes dellechiajei", taxid: 260824, family: "Polycitoridae", order: "Aplousobranchia", cls: "Ascidiacea", asm: [
      { n: "kaCysDell1.1", acc: "GCA_988225535.1", level: "Chromosome", chrPct: 99.3, size: "1.33 Gb", year: 2026, note: "Genoscope, chromosome-level (21 chromosomes; Mediterranean)." },
    ]},

    // ===================== APPENDICULARIA · COPELATA =====================
    { sp: "Oikopleura dioica", taxid: 34765, family: "Oikopleuridae", order: "Copelata", cls: "Appendicularia", asm: [
      { n: "OKI2018_I68_1.0", acc: "GCA_907165135.1", level: "Chromosome", chrPct: 99, size: "64 Mb", year: 2021, ref: "Reference", gm: true, refseq: "GCF_907165135.1", note: "Okinawa population, telomere-to-telomere (OIST). One of the smallest animal genomes. RefSeq GCF_907165135.1." },
      { n: "ASM20955v1", acc: "GCA_000209555.1", level: "Scaffold", size: "45 Mb", year: 2010, note: "Second Genoscope 2010 deposit (4,196 scaffolds, N50 20 kb) — more fragmented than ASM20953v1, which carries the ANISEED OdB3 gene models." },
      { n: "ASM20953v1", acc: "GCA_000209535.1", level: "Scaffold", size: "70 Mb", year: 2010, aniseed: true, note: "Original Genoscope draft (Denoeud et al. 2010), Bergen strain. Carries the ANISEED gene model — ANISEED serves the scaffolded OdB3 fasta (S1, S2, … ~6.8/5.5 Mb) of this assembly, with a 2019 protein set. Not the OKI2018 reference." },
    ]},
    { sp: "Oikopleura vanhoeffeni", taxid: 2056977, family: "Oikopleuridae", order: "Copelata", cls: "Appendicularia", asm: [
      { n: "ASM436785v1", acc: "GCA_004367855.1", level: "Scaffold", size: "644 Mb", year: 2019, gm: true, note: "Univ. of Bergen, scaffold-level." },
    ]},
    { sp: "Oikopleura albicans", taxid: 2500139, family: "Oikopleuridae", order: "Copelata", cls: "Appendicularia", asm: [
      { n: "ASM436787v1", acc: "GCA_004367875.1", level: "Scaffold", size: "366 Mb", year: 2019, gm: true, note: "Univ. of Bergen, scaffold-level." },
    ]},
    { sp: "Oikopleura longicauda", taxid: 107032, family: "Oikopleuridae", order: "Copelata", cls: "Appendicularia", asm: [
      { n: "ASM436789v1", acc: "GCA_004367895.1", level: "Contig", size: "309 Mb", year: 2019, gm: true, note: "Univ. of Bergen, contig-level." },
    ]},
    { sp: "Oikopleura fusiformis", taxid: 2547608, family: "Oikopleuridae", order: "Copelata", cls: "Appendicularia",
      status: "progress", asm: [],
      progress: { state: "assembled", share: "author", year: 2026,
        level: "Draft assembly — not scaffolded (no Hi-C data yet)",
        gm: "None deposited",
        contact: "Johannes Nicolaus Wibisana", institution: "OIST (Genomics and Regulatory Systems Unit)", country: "Japan",
        pub: [
          { label: "Wibisana et al. 2024, F1000Research 13:1357 (mitogenome)", url: "https://doi.org/10.12688/f1000research.157311.3" },
          { label: "GenBank LC830956", url: "https://www.ncbi.nlm.nih.gov/nuccore/LC830956" },
          { label: "BioProject PRJNA1152617", url: "https://www.ncbi.nlm.nih.gov/bioproject/PRJNA1152617" },
        ],
        note: "The species of the F1000Research paper, published there as an “unidentified Oikopleura species” from Tamari harbor, Amami Oshima (Kagoshima, Japan). The paper assembled the complete 13,058-bp mitogenome from PacBio Sequel II reads (SRA SRR30429256). A somatic (nuclear) genome draft exists, but it has not been scaffolded because there is no Hi-C data for it yet." } },
    { sp: "Mesochordaeus erythrocephalus", taxid: 2501294, family: "Oikopleuridae", order: "Copelata", cls: "Appendicularia", asm: [
      { n: "ASM436797v1", acc: "GCA_004367975.1", level: "Scaffold", size: "874 Mb", year: 2019, gm: true, note: "Univ. of Bergen, scaffold-level." },
    ]},
    { sp: "Bathochordaeus stygius", taxid: 2005485, family: "Oikopleuridae", order: "Copelata", cls: "Appendicularia", asm: [
      { n: "ASM436795v1", acc: "GCA_004367955.1", level: "Scaffold", size: "397 Mb", year: 2019, gm: true, note: "Univ. of Bergen, scaffold-level. Deep-sea giant larvacean." },
    ]},
    { sp: "Fritillaria borealis", taxid: 2507563, family: "Fritillariidae", order: "Copelata", cls: "Appendicularia", asm: [
      { n: "ASM436807v1", acc: "GCA_004368075.1", level: "Scaffold", size: "143 Mb", year: 2019, note: "Univ. of Bergen. Only non-Oikopleuridae appendicularian genome." },
    ]},

    // ===================== THALIACEA · SALPIDA =====================
    { sp: "Salpa thompsoni", taxid: 569448, family: "Salpidae", order: "Salpida", cls: "Thaliacea", asm: [
      { n: "tSalTho2.1", acc: "GCA_047495815.1", level: "Contig", size: "743 Mb", year: 2025, ref: "Reference", gm: true, note: "Univ. of Connecticut, contig-level. Antarctic salp." },
      { n: "Salp genome 1.0", acc: "GCA_001749815.1", level: "Scaffold", size: "319 Mb", year: 2016, note: "Earlier draft." },
    ]},
    { sp: "Salpa aspera", taxid: 942553, family: "Salpidae", order: "Salpida", cls: "Thaliacea", asm: [
      { n: "tSalAsp1.1", acc: "GCA_047324265.1", level: "Scaffold", size: "903 Mb", year: 2025, gm: true, note: "Univ. of Connecticut, scaffold-level." },
    ]},
    { sp: "Thalia democratica", taxid: 34761, family: "Salpidae", order: "Salpida", cls: "Thaliacea", asm: [
      { n: "ktThaDemo2.hap1.1", acc: "GCA_965202585.1", level: "Chromosome", chrPct: 90.7, size: "802 Mb", year: 2025, ref: "Reference", gm: true, refseq: "GCF_965202585.1", note: "Sanger ToL, chromosome-level. RefSeq GCF_965202585.1. Hap2 GCA_965202575.1." },
    ]},
    { sp: "Pegea sp. RAD2-039", taxid: 3019176, family: "Salpidae", order: "Salpida", cls: "Thaliacea", asm: [
      { n: "ASM3462036v1", acc: "GCA_034620365.1", level: "Contig", size: "106 Mb", year: 2023, gm: true, note: "Bigelow Laboratory, contig-level, single-cell-derived; species unresolved." },
    ]},

    // ===== Species with a gene model but NO NCBI assembly (from TUNOME / ANISEED) =====
    { sp: "Corella inflata", taxid: 323294, family: "Corellidae", order: "Phlebobranchia", cls: "Ascidiacea", asm: [
      { n: "Core_infl", resource: { url: "http://ryanlab.whitney.ufl.edu/genomes/Core_infl/", label: "Ryan Lab" }, level: "Scaffold", size: "121 Mb", year: 2020, gm: true, note: "No NCBI GCA. Genome + gene models hosted by the Ryan Lab (also in ANISEED/TUNOME)." },
    ]},
    { sp: "Botrylloides leachii", taxid: 62808, family: "Styelidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "Bleachii draft (SBv3)", resource: { url: "https://www.aniseed.fr/", label: "ANISEED" }, level: "Scaffold", size: "159 Mb", year: 2018, gm: true, aniseed: true, note: "Draft genome (Blanchoud et al. 2018); no NCBI GCA. Regeneration model. Genome + gene models via ANISEED/TUNOME — ANISEED: SBv3 genome, v5 transcripts, v4 proteins." },
    ]},
    { sp: "Molgula oculata", taxid: 27575, family: "Molgulidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "MolOcul2014", resource: { url: "https://www.aniseed.fr/", label: "ANISEED" }, level: "Scaffold", size: "154 Mb", year: 2014, gm: true, aniseed: true, note: "No NCBI GCA. Tail-forming species; genome + gene models via ANISEED/TUNOME — ANISEED serves the “Mocu_genome_v12” fasta of this assembly." },
    ]},
    { sp: "Molgula occulta", taxid: 30283, family: "Molgulidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "MolOccu2014", resource: { url: "https://www.aniseed.fr/", label: "ANISEED" }, level: "Scaffold", size: "175 Mb", year: 2014, gm: true, note: "No NCBI GCA. Tailless species (classic tail-loss evo-devo pair with M. oculata); genome + gene models via ANISEED/TUNOME." },
    ]},
    { sp: "Molgula occidentalis", taxid: 30282, family: "Molgulidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "MolOcci2014", resource: { url: "https://www.aniseed.fr/", label: "ANISEED" }, level: "Scaffold", size: "250 Mb", year: 2014, gm: true, aniseed: true, note: "No NCBI GCA. Genome + gene models via ANISEED/TUNOME — ANISEED release “august 2015” of this assembly." },
    ]},
    { sp: "Molgula manhattensis", taxid: 30281, family: "Molgulidae", order: "Stolidobranchia", cls: "Ascidiacea", asm: [
      { n: "kaMolManh1.1", acc: "GCA_988426615.1", level: "Chromosome", chrPct: 88.7, size: "198 Mb", year: 2026, note: "Genoscope, chromosome-level (18 chromosomes; released 2026-10-21). Sea grape." },
    ]},
  ],
};
