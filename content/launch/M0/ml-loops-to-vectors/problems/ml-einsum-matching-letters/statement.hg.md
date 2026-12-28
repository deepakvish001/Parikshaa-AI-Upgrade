`np.einsum` mein aap **letters se** batate ho ki kaunse numbers milenge aur kaunse judenge. Example: `np.einsum("ij,j->i", A, v)`.

- Arrow se pehle har array ke har axis ko ek letter milta hai. Table `A` mein rows `i` hain aur columns `j`; list `v` mein jagah `j` hai.
- **Same letter matlab same jagah.** Isliye `A[i, j]` ko `v[j]` se multiply kiya jaata hai.
- Arrow ke baad wo letters hain jo aap rakhte ho. **Jo letter wahan nahi hai, wo jod diya jaata hai.** Yahan `j` gaya, isliye har row `i` ko ek sum milta hai.

Ab school mele ko teen hisaab chahiye.

1. **Kul paisa.** Item `i` ka daam `price[i]` hai aur `sold[i]` pieces bike. Item by item multiply karo aur sab jod do: ek number.
2. **Pack ke daam.** Har item `packs[j]` pieces ke pack mein bhi bikta hai. Aisi table banao jisme row `i`, column `j` mein `price[i] * packs[j]` ho.
3. **Har stall ka paisa.** Har stall ke apne daam hain. `stall_price` aur `stall_sold` ek hi shape ki tables hain: har stall ki ek row, har item ka ek column. Box by box multiply karo aur har row ke andar jodo: har stall ka ek number.

**`fair_bills(price, sold, packs, stall_price, stall_sold)` likho** aur teeno results isi order mein return karo. Har ek ke liye `np.einsum` ki ek line try karo.
