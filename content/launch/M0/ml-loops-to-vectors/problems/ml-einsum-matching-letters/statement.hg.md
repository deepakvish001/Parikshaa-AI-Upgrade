School mele ke teen hisaab nikaalo; har ek ke liye `np.einsum` ki ek line try karo.

`np.einsum` **letters se** batata hai ki kaunse numbers multiply honge aur kaunse jude, jaise `np.einsum("ij,j->i", A, v)`.

- Arrow se pehle har array ko har axis ka ek letter milta hai: table `A` me rows `i` aur columns `j`; list `v` me jagah `j`.
- **Same letter matlab same jagah**, to `A[i, j]` `v[j]` se multiply hota hai.
- Arrow ke baad wo letters hain jo rakhne hain. **Jo letter gayab hai uspar jod hota hai.** Yahan `j` nahi hai, to har row `i` ka ek sum banta hai.

Teen hisaab:

1. **Kul paisa.** Item `i` ki keemat `price[i]` hai aur `sold[i]` piece bike. Item dar item multiply karke sab jodo: ek number.
2. **Pack ke daam.** Har item `packs[j]` piece ke pack me bhi bikta hai. Wo table banao jisme row `i`, column `j` par `price[i] * packs[j]` ho.
3. **Har stall ka paisa.** `stall_price` aur `stall_sold` ki shape same hai: har stall ki row, har item ka column. Khaane se khaana multiply karo aur har row ke andar jodo: har stall ka ek number.

**`fair_bills(price, sold, packs, stall_price, stall_sold)` likho** aur **teeno results isi order me return karo.**
