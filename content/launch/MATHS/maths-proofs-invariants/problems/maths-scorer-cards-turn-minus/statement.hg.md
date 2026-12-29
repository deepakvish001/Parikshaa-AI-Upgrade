`n` cards ek line me hain, number `1` se `n`, har ek par ek poora number jo negative bhi ho sakta hai.

Jab tak cards `1, 2, ..., n - 1` me se koi negative number dikhata hai, aisa koi ek card chuno, maan lo us par `v` hai. Uske har padosi card me `v` jodo, phir chune card par `-v` kar do. Card `1` ka sirf ek padosi hai, isliye use chunne par card `2` me `v` **do baar** judta hai. **Aakhri card kabhi nahi chuna jaata**, chahe negative ho.

Ye process hamesha rukta hai, aur picks ki ginti aur aakhri line tumhari pasand par depend nahi karti. **Picks ki ginti aur aakhri line batao.**

Function `settleCards(n, card)` likho (Python me: `settle_cards`) jo dono cheezein lautaye.
