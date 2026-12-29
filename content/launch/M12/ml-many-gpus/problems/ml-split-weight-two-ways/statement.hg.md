Network ke ek chaude block ko uske middle columns se `k` machines (**sheds**) me baanto. Ek hi tukde me wo ye nikaalta

$$Y = \max(0,\ X W_1 + b_1)\, W_2 + b_2$$

`X` ki shape `(n, d)`, `W1` ki `(d, f)`, `b1` ki `(f,)`, `W2` ki `(f, o)` aur `b2` ki `(o,)` hai. `max` har number par alag chalta hai.

`f` middle columns order me baante jaate hain: shed 0 pehle `cuts[0]` sambhalta hai, shed 1 agle `cuts[1]`, aur aage. Kisi shed ko koi na mile, ye ho sakta hai. `W1`, `b1` aur `W2` me se shed **sirf wo numbers rakhta hai jo uske apne middle columns ko chhoote hain**. `X` har shed ke paas poora hai.

Har shed `(n, o)` shape ki ek table, apna **part**, banata hai. Saare sheds ke parts jodkar aur phir us sum me `b2` jodkar `Y` aana chahiye. `b2` kisi part me nahi. Bina middle column wale shed ka part zeros se bhara hai.

Phir belts chalti hain. Middle column wala pehla shed **collector** hai.

1. Middle column wala har doosra shed apna poora part collector ko bhejta hai. Bina column wale kuch nahi bhejte.
2. Collector `Y` poora karke baaki `k - 1` sheds me se har ek ko poora bhejta hai.

**`split_block(X, W1, b1, W2, b2, cuts)` likho.** Teen cheezein return karo: parts `(k, n, o)` shape ke ek array me, table `Y`, aur belts par kul kitne numbers gaye. Inputs ko mat badalna.
