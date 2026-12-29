**Har batch ke liye batao ki poora batch rakhne ke baad tower me kitne pallets hain.**

- Har pallet ka ek **level** hai. Shuru me tower khali hai aur batches ke beech me saaf nahi hota.
- Jab upar ke do pallets ka level `x` same ho, to wo level `x + 1` ka **ek** pallet ban jaate hain. Jab tak upar ke do levels barabar hain ye chalta rehta hai, uske baad hi agla pallet aata hai.
- `n` batches hain. Batch `i` me `c_i` pallets hain, sabka level `e_i`, jo tower par **ek ek karke** rakhe jaate hain.

Function `towerHeights(n, e, c)` likho (Python aur C me: `tower_heights`) jo ye `n` numbers lautaye.
