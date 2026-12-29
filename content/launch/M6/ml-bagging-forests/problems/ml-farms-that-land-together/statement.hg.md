Missing readings ko aise averages se bharo jinka weight is par ho ki kitni baar khet forest ke ek hi leaf mein girte hain.

Kheton $i$ aur $k$ ki **closeness** $B$ trees mein se wo hissa hai jisme dono ek leaf mein hain, jahan $[\ldots]$ sach ho to 1, warna 0:

$$p_{ik} = \frac{1}{B} \sum_{b=1}^{B} [\text{leaf}_{ib} = \text{leaf}_{kb}]$$

Leaf numbers apne tree ke hain: ek tree ke leaf 7 ka doosre ke leaf 7 se koi rishta nahi.

Khet $i$ ki column $j$ wali missing reading ban jaati hai, jahan $K_j$ wo khet hain jinki column $j$ reading pata hai,

$$\hat{x}_{ij} = \frac{\sum_{k \in K_j} p_{ik}\, x_{kj}}{\sum_{k \in K_j} p_{ik}}$$

Khet $i$ kabhi $K_j$ ke kisi khet ke saath leaf share na kare to column ki known readings ka sada mean lo. Column mein koi known reading na ho to 0. Har gap shuru mein pata readings se bhara jaata hai, kabhi doosri bhari value se nahi.

**`fill_gaps(leaves, X)` likho.** `leaves` poore numbers ka `(n, B)` shape, `X` `(n, d)` shape mein, missing jagah `nan`. **Naya `(n, d)` array return karo**: known readings waisi hi, gaps bhare hue. Inputs mat badalna.

20000 khet ho sakte hain. Saare jodon ki table ko 400 million numbers chahiye, jo 256 MB mein nahi aate.
