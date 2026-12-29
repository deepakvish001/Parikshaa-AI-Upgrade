`n` records time ke kram me hain aur record `i` ka size `a[i]` hai. Inhe paas-paas records ke zyada se zyada `k` **batches** me kaato, har record theek ek batch me. **Saare batches me sabse bhaari load jitna ho sake chhota karo, aur wo load lautao.**

- Har batch me **do sabse bade records free** hain.
- Batch ka **load** uske baaki records ke size ka total hai, isliye ek ya do records wale batch ka load 0 hai.
- Sabse bade size wale records do se zyada hon tab bhi sirf do free hote hain.

Function `smallestHeaviest(a, k)` likho (Python aur C me: `smallest_heaviest`).
