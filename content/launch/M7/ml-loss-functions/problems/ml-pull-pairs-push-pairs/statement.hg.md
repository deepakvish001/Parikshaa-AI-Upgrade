Pottery class apne pots ki photo leti hai, aur ek model har photo ko ek vector mein badalta hai. **Same** pot ki photos paas honi chahiye, alag pots ki photos kam se kam `gap` door. Model photos ke pairs se seekhta hai.

Pair ke vectors $a$ aur $b$ hon, to $d = \|a - b\|$ seedhi line ki doori hai. Pair ki cost hai

- $d^2$ jab photos same pot ki hon;
- $\max(0, \text{gap} - d)^2$ jab wo alag pots ki hon.

Loss saare pairs ka mean hai. `pair_loss(vecs, i, j, same, gap)` ko loss return karna hai, aur `vecs` ke shape ka ek array jisme uske har number ke liye loss ka slope ho. `vecs` ka shape `(n, dim)` hai; pair number `q` rows `i[q]` aur `j[q]` ko jodta hai, aur `same[q]` 1 ya 0 hai. Ek photo kai pairs mein ho sakti hai, ya kisi mein nahi (slope 0). Do alag pots bilkul ek hi point par hon ($d = 0$) to alag hone ki koi disha nahi hai: unka pair loss mein gina jaata hai aur slope 0 deta hai.

**Editor wala function toota hua hai.** Uska loss hamesha sahi hai, lekin training ke notes kehte hain:

1. Kabhi kabhi ek step ke baad kisi photo ke vectors `nan` ban jaate hain.
2. Alag pots ki photos jo pehle se door thi, step by step phir paas aane lagti hain.
3. Jo photo kai pairs mein hai, wo aise chalti hai jaise sirf ek ya do pairs mein ho.

**Dhoondho kya galat hai aur `pair_loss` ko theek karo.** Inputs ko mat badalna.
