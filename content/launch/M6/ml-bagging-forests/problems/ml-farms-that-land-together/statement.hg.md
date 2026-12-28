Zile ka har khet ek forest ke har tree mein neeche gaya, aur office ne likh liya ki wo kis leaf mein gira. Jo do khet baar baar ek hi leaf mein girte hain, wo forest ki nazar mein ek jaise hain. Khet $i$ aur $k$ ki **nazdeeki** un trees ka hissa hai, kul $B$ mein se, jinme dono ek hi leaf mein hain. $\text{leaf}_{ib}$ tree $b$ mein khet $i$ ka leaf hai, aur $[\ldots]$ 1 hai jab andar ki baat sach ho, warna 0:

$$p_{ik} = \frac{1}{B} \sum_{b=1}^{B} [\text{leaf}_{ib} = \text{leaf}_{kb}]$$

Leaf ke number apne tree ke hote hain: ek tree ke leaf 7 ka doosre tree ke leaf 7 se koi lena dena nahi.

Kuch readings, jaise mitti ka acid ya paani ki gehrai, gayab hain. Column $j$ mein khet $i$ ki gayab reading us column ki pata readings ke mean se bharti hai, jisme weight nazdeeki hai. $K_j$ wo khet hain jinki column $j$ ki reading pata hai:

$$\hat{x}_{ij} = \frac{\sum_{k \in K_j} p_{ik}\, x_{kj}}{\sum_{k \in K_j} p_{ik}}$$

Agar khet $i$ kabhi $K_j$ ke kisi khet ke saath ek leaf mein nahi girta, to column ki pata readings ka saada mean lo. Agar column mein ek bhi reading pata nahi, to 0 lo. Har khaali jagah unhi readings se bharti hai jo shuru mein pata thi, kisi doosri bhari hui value se kabhi nahi.

**`fill_gaps(leaves, X)` likho.** `leaves` ka shape `(n, B)` hai, whole numbers ke saath. `X` ka shape `(n, d)` hai aur jahan reading gayab hai wahan `nan` hai. Naya `(n, d)` array return karo: pata readings waisi hi rahein, khaali jagah bhar jaayein. Inputs ko mat badalna.

Khet 20000 tak ho sakte hain. Saare jodon ki table ko 400 million numbers chahiye aur wo 256 MB ki memory limit mein nahi aati.
