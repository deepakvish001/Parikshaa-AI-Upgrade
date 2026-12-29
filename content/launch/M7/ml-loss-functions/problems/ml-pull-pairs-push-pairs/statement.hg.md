`pair_loss(vecs, i, j, same, gap)` ko theek karo, jo photo vectors ke pairs ka contrastive loss hai. Iska loss sahi hai, slopes sahi nahi.

- `vecs`: shape `(n, dim)`, har photo ka ek vector.
- `i`, `j`: pair number `q` rows `i[q]` aur `j[q]` ko jodta hai.
- `same`: `same[q]` 1 (same pot) ya 0 (alag pots) hai.
- `gap`: alag pots kitni door hone chahiye.

$d = \|a - b\|$ seedhi line ki doori ho, to pair ki cost hai

- $d^2$ jab photos same pot ki hon;
- $\max(0, \text{gap} - d)^2$ jab wo alag pots ki hon.

Loss saare pairs ka mean hai. Loss return karo aur `vecs` ke shape ka array jisme uske har number ke liye loss ka slope ho. Ek photo kai pairs mein ho sakti hai, ya kisi mein nahi (slope 0). Do alag pots bilkul ek hi point par hon ($d = 0$) to alag hone ki koi disha nahi: unka pair loss mein gina jaata hai aur slope 0 deta hai.

**Editor wala function toota hua hai.** Training ke notes kehte hain:

1. Kabhi kabhi ek step ke baad kisi photo ke vectors `nan` ban jaate hain.
2. Alag pots ki photos jo pehle se door thi, step by step phir paas aane lagti hain.
3. Jo photo kai pairs mein hai, wo aise chalti hai jaise sirf ek ya do pairs mein ho.

**Dhoondho kya galat hai aur `pair_loss` ko theek karo.** Inputs ko mat badalna.
