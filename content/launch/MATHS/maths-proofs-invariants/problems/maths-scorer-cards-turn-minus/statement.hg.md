Gaon ke cricket match ka scorer `n` cards ek line me rakhta hai, number `1` se `n` tak. Har card par ek poora number hai, jo negative bhi ho sakta hai.

Jab tak cards `1, 2, ..., n - 1` me se kam se kam ek card negative number dikhata hai, wo aisa koi bhi ek card chunta hai. Maan lo us par `v` hai. Wo uske har padosi card me `v` jodta hai, aur phir chune hue card par `-v` kar deta hai. Card `1` ka sirf ek padosi hai, isliye card `1` chunne par card `2` me `v` **do baar** judta hai. **Aakhri card kabhi nahi chuna jaata**, chahe wo negative ho.

Ye saabit kiya ja sakta hai ki wo hamesha rukta hai, aur picks ki ginti aur aakhri line is par depend nahi karti ki wo kaunse cards chunta hai. **Picks ki ginti aur aakhri line batao.**

Function `settleCards(n, card)` likho (Python me: `settle_cards`) jo dono cheezein lautaye.
