Gaon ke mele mein kuch stalls khana bechte hain aur ring game bhi chalate hain. Aise stall par do counters hote hain par **cash box sirf ek**.

Class `CashBox` likhi hui hai: usme `long long cash` hai, aur `CashBox(long long start)` usme `start` rupaye rakhta hai (bina argument ke 0). **Teen classes likho.**

- `FoodCounter` ek `CashBox` hai. `void sell(long long price, long long qty)` cash mein `price * qty` jodta hai aur `plates` mein `qty`.
- `GameCounter` ek `CashBox` hai. `bool play(long long fee, long long prize)` pehle fee cash mein leta hai aur `games` mein 1 jodta hai. Phir agar cash kam se kam `prize` hai to prize de deta hai aur `true` return karta hai. Warna kuch nahi deta aur `false` return karta hai. Prize 0 ka matlab haari hui throw.
- `ComboStall` dono counters hai. `ComboStall(long long start)` apna ek box `start` rupaye se kholta hai.

`FoodCounter` aur `GameCounter` mein public `long long` member `plates` aur `games` chahiye, shuru mein 0. Program `sell` ko `FoodCounter&` se, `play` ko `GameCounter&` se bulata hai, aur `cash` dono se padhta hai.
