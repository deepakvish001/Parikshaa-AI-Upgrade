Ek print shop apna album table `A` mein rakhta hai: har photo ki ek row, kaagaz ke har spot ka ek column. Table itni badi hai ki use saari layers mein toda nahi ja sakta. Par use multiply kiya ja sakta hai, isliye shop use columns ke sirf kuch random mix se dekhta hai.

Mix diye hue hain: `G` mein `A` ke har column ke liye ek row hai, aur random numbers ke `l` columns. Album par `p` extra passes ke saath mix in `l` columns ke barabar hain

$$Y = (A A^\top)^p A \, G$$

Ek table ko **reachable** kaho jab uska har column $Y$ ke columns ke multiples ka sum ho. Ek table mein **zyada se zyada `k` layers** hain jab wo (ek column) guna (ek row) jaisi zyada se zyada `k` tables ka sum ho.

$T$ wo reachable table hai jisme zyada se zyada `k` layers hain aur jo $A$ ke sabse paas hai, yaani $\sum_{ij} (A_{ij} - T_{ij})^2$ sabse chhota hai. Shop ye jaanna chahta hai

- $T$ ki `k` strengths (singular values), sabse badi pehle, aur kam hon to ant mein zeros
- kitna hissa kho gaya, $\sum_{ij} (A_{ij} - T_{ij})^2 \; / \; \sum_{ij} A_{ij}^2$

**`sketch_layers(A, G, p, k)` likho** aur `k` strengths ka array aur khoya hua hissa return karo. Zeros ki table ke liye hissa 0 hai.

Shop ke pehle program ne $Y$ ko theek waise hi nikala jaise likha hai. Zyada passes par uske jawab aur kharab hue: $Y$ ke saare columns ek hi taraf point karne lage. Formula batata hai ki kaunsi $T$ chahiye; wahan kaise pahunchna hai, ye tumhare upar hai. Ye $T$ reachable shabd ke bina wali `k` layers ki sabse achhi table nahi hai.

Tests ke album chhote hain, aur `np.linalg` ka har ready call use kar sakte ho, wo bhi jo columns ko right angle par laate hain ya strengths nikalte hain.
