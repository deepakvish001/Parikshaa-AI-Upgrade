Catalogue `n` sections ka tree hai: section `1` root hai, aur section `i > 1` section `parent[i]` ke andar hai. Har section me accession number `num[i]` wali ek kitaab hai; alag sections me same number ho sakta hai. **Har section ke liye batao ki uske label me kitni ranges lagengi.**

- Section ki **collection** us me aur uske neeche ke saare sections me mile numbers ka set hai.
- Label par collection consecutive numbers ki ranges me likhi jaati hai. Jaise `{4, 5, 6, 9, 11, 12}` aise likhte hain: `4-6, 9, 11-12`, yaani `3` ranges.
- Jo number kai baar aata hai wo ek hi baar likha jaata hai.

Function `rangeCounts(n, parent, num)` likho (Python aur C me: `range_counts`) jo sections `1, 2, ..., n` ke jawab de.
