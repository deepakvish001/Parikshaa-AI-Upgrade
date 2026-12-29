`K` bird species mein se har ek hidden Markov model hai; raat ki aawaazon ki log probability nikaalo aur best species batao.

Har model mein `S` chhupe moods aur `M` sounds hain:

- `starts[k][i]`: pehla minute mood `i` mein hone ka chance;
- `trans[k][i][j]`: mood `i` ke baad mood `j` aane ka chance;
- `emits[k][i][o]`: mood `i` ke sound `o` dene ka chance.

Moods $z_1 \ldots z_n$ aur sounds $o_1 \ldots o_n$ ke liye:

$$P(o, z) = \text{start}(z_1) \cdot \text{emit}(z_1, o_1) \cdot \text{trans}(z_1, z_2) \cdot \text{emit}(z_2, o_2) \cdots$$

Moods dikhte nahi, isliye $P(o) = \sum_z P(o, z)$. `-1` sound matlab recorder fail: minute beeta aur mood badal sakta tha, par koi `emit` factor nahi.

**`night_scores(starts, trans, emits, sounds)` likho.** Shapes: `(K, S)`, `(K, S, S)`, `(K, S, M)`, `(n,)`. **Do cheezein return karo:** `K` values $\log P(o)$ (natural log) ki list, jahan $P(o)$ theek 0 ho wahan `-inf`, aur best species ka index. Sabse bade se `0.000001` ke andar wali values barabar, chhota index jeetta hai. Har value `-inf` ho to index `-1`.

Chances theek 0 ho sakte hain. $10^{-5000}$ jitna chhota chance **0 nahi** hai. Inputs mat badalna.
