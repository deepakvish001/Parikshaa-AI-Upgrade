Ek district library ka catalogue `n` sections ka tree hai. Section `1` root hai, aur section `i > 1` section `parent[i]` ke andar hai. Har section ki apni shelf par ek kitaab hai, jiska accession number `num[i]` hai. Alag sections me same number ki copies ho sakti hain.

Kisi section ki **collection** us me aur uske neeche ke saare sections me mile numbers ka set hai. Uske label par collection consecutive numbers ki ranges me likhi jaati hai. Jaise, numbers `{4, 5, 6, 9, 11, 12}` aise likhe jaate hain: `4-6, 9, 11-12`, yaani `3` ranges. Jo number kai baar aata hai wo ek hi baar likha jaata hai.

**Har section ke liye batao ki uske label me kitni ranges lagengi.**

Function `rangeCounts(n, parent, num)` likho (Python aur C me: `range_counts`) jo sections `1, 2, ..., n` ke jawab de.
