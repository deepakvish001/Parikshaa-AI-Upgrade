Bina space wale naam ko un **pieces** me todo jo saath me sabse zyada mumkin hain (unigram tokenization).

Tumhare paas `v` pieces (chhoti strings) ki list hai aur har ek kitni baar use hota hai. Piece `k` ki probability $p_k$ hai. Split ke pieces independent hain, isliye split ki probability unke pieces ka product hai. Bahut chhote numbers ke products store karne ke liye bahut chhote ho jaate hain, isliye logarithms rakhte hain, whole numbers me:

$$s_k = \text{round}(1000 \cdot \ln p_k)$$

Split ka score uske pieces ke scores ka **sum** hai, aur best split ka sum sabse bada hai. Saare scores 0 ya usse kam hain.

Split ko poora naam order me dhakna hai, bina gap aur overlap ke. Agar koi akela letter list me ek letter wale piece ke roop me **nahi** hai, to wo akele **unknown** piece ki tarah bhi use ho sakta hai: uski id `-1` aur score `miss` hai. Ye har us jagah allowed hai jahan aisa letter khada ho, chahe lambe pieces bhi use dhakte hon. List wala letter kabhi unknown nahi ho sakta.

Kai splits ka best score same ho sakta hai. Tab **sabse kam pieces** wala lo. Phir bhi kai hon to baayein se compare karo: pehli alag jagah par **lambe** piece wala lo.

**`best_cut(name, pieces, scores, miss)` likho.** `name` string hai, `pieces` alag strings ki list, `scores` `(v,)` shape ka 1-D integer array, `miss` whole number. `pieces[k]` ki id `k` hai. Best score aur ids ki list return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
