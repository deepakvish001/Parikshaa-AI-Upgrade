Satellite photos ke saath chhote captions aate hain, jaise "gehun, abhi paani diya". Ek model photo ko `D` numbers banata hai, doosra caption ko `D` numbers. Achhe models photo ko **uske apne** caption ke paas rakhte hain. Baad mein yahi models aisi fasal ka naam bhi bata dete hain jo unhe kabhi sikhayi nahi gayi: har fasal ke liye kuch vaakya likho aur dekho kaunsi fasal sabse paas hai.

"Paas" ka matlab cosine hai: har vector ko uski length se divide karo, phir dot product lo.

**Hissa 1, loss.** Photo `i` aur caption `i` saath ke hain, aise `N` pairs hain. Unit vectors $p_i$ (photo) aur $c_j$ (caption) se scores ki table hai

$$S_{ij} = \alpha \cdot (p_i \cdot c_j), \qquad \alpha = \min(e^{s}, \text{cap})$$

Do photos ek hi tarah ke khet ki ho sakti hain, tab dono captions dono par theek baithte hain. Array `field` ye batata hai: photo `i` aur caption `j` **sahi pair** hain jab `field[i] == field[j]`. $R_i$ `i` ke sahi saathiyon ka set hai; usmein `i` khud hamesha hota hai.

$$L_{\text{photo}} = -\frac{1}{N} \sum_{i} \frac{1}{|R_i|} \sum_{j \in R_i} \log \frac{e^{S_{ij}}}{\sum_{m} e^{S_{im}}}$$

$L_{\text{caption}}$ wahi cheez hai, bas dono taraf badal kar: har caption `j` **apne column mein** saari photos ko dekhta hai. Loss in dono ka mean hai. Log natural log hai.

**Hissa 2, naam.** `K` fasalein hain, har ek ke `M` vaakya, `prompts` ki shape `(K, M, D)` hai. Har fasal ke liye: uske `M` vectors mein se har ek ko unit length ka banao, unka mean lo, aur us mean ko phir se unit length ka banao. Yahi fasal ka vector hai. Photo ko sabse bade cosine wali fasal milti hai. Agar aur fasalein sabse bade cosine se `0.000000001` ke andar hon, to unmein sabse chhota fasal number lo. Chuni hui fasal ka share bhi do: `K` cosines par softmax, har cosine usi $\alpha$ se multiply hokar.

**`match_and_name(photos, captions, field, s, cap, prompts)` likho.** `photos` aur `captions` ki shape `(N, D)` hai, `field` ki `(N,)`. Loss, `N` fasal numbers (0 se) ka integer array aur unke `N` shares ka float array return karo. $\alpha$ 10000 tak ja sakta hai, isliye $e^{S}$ ke saath savdhaan raho. Inputs ko mat badalna.
