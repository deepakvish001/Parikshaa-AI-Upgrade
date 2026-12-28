Ek film club ek table $V$ rakhta hai: har member ki ek row, har film ka ek column, aur har value batati hai ki us member ne wo film kitni baar dekhi. Club maanta hai ki iske peeche kuch chhupi **pasand** hain, jaise comedy ya horror. Use do chhoti tables chahiye:

- $W$, shape `(m, k)`: member mein har pasand kitni hai.
- $H$, shape `(k, n)`: film mein har pasand kitni hai.

Inka product $W H$ table $V$ ke paas hona chahiye. Koi value negative nahi ho sakti, isliye pasand sirf judti hain, ek doosre ko kaatti nahi. Club di hui tables se shuru karta hai aur ek round ko `steps` baar dohrata hai. Round ke do hisse hain, **isi kram mein**:

$$H \leftarrow H \odot \frac{W^\top V}{W^\top W H + \text{eps}}$$

$$W \leftarrow W \odot \frac{V H^\top}{W H H^\top + \text{eps}}$$

Doosra hissa usi round ka **naya** $H$ leta hai. Yahan $\odot$ aur fraction har entry par alag alag chalte hain, $W^\top$ matlab $W$ jisme rows aur columns badal gaye, aur `eps` ek chhota number hai jo neeche ki har entry mein judta hai.

**`split_tastes(V, W0, H0, steps, eps)` likho.** `V` integer array hai, shape `(m, n)`; `W0` aur `H0` float arrays hain. `W`, `H` aur aakhri round ke baad ka error return karo,

$$\text{error} = \sqrt{\sum_{i,j} (V_{ij} - (WH)_{ij})^2}$$

`steps = 0` ho to shuruaati tables aur unka error return karo. Inputs ko mat badalna: program ye check karta hai.
