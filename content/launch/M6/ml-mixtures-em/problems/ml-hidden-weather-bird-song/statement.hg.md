Jungle mein ek recorder har minute ek awaaz likhta hai. Chidiya ka ek chhupa hua **mood** hota hai, jo har minute badal sakta hai, aur mood tay karta hai ki kaunsi awaaz ki sambhavna zyada hai.

`K` species hain, aur har ek ka apna model hai jisme `S` moods aur `M` awaazein hain:

- `starts[k][i]`: pehla minute mood `i` mein hone ka chance;
- `trans[k][i][j]`: mood `i` ke baad mood `j` aane ka chance;
- `emits[k][i][o]`: mood `i` se awaaz `o` nikalne ka chance.

Moods $z_1 \ldots z_n$ aur awaazon $o_1 \ldots o_n$ ke liye, dono ke saath hone ka chance hai

$$P(o, z) = \text{start}(z_1) \cdot \text{emit}(z_1, o_1) \cdot \text{trans}(z_1, z_2) \cdot \text{emit}(z_2, o_2) \cdots$$

Moods kisi ne nahi dekhe, isliye awaazon ka chance moods ki **har** list par sum hai: $P(o) = \sum_z P(o, z)$.

Awaaz `-1` ka matlab hai ki us minute recorder fail tha. Minute phir bhi beeta aur mood phir bhi badal sakta tha, bas uska `emit` factor nahi hai.

**`night_scores(starts, trans, emits, sounds)` likho.** Shapes hain `(K, S)`, `(K, S, S)`, `(K, S, M)` aur `(n,)`. Do cheezein return karo: `K` values $\log P(o)$ ki list (natural log), jahan $P(o)$ theek 0 ho wahan `-inf`, aur sabse achhi species ka index. Jo values sabse badi value se `0.000001` ke andar hain wo barabar maani jaati hain, aur sabse chhota index jeetta hai. Agar har value `-inf` ho, to index `-1` hai.

Chances theek 0 ho sakte hain. $10^{-5000}$ jitna chhota chance 0 **nahi** hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
