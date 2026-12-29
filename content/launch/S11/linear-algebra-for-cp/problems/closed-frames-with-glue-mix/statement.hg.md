Model me `n` corner blocks aur `m` rods hain; rod `i` blocks `u` aur `v` ko jodti hai aur uska glue mix `w` hai. **Har `q` maangi gayi value `t` ke liye, un frames ko gino jinka mix theek `t` hai, modulo 1000000007.**

- **Frame** rods ka koi bhi set hai (khaali bhi) jisme har block ko rod ke **even** sire chhoote hain.
- Frame ka **mix** uski rods ke glue mixes ka XOR hai (khaali frame ka `0`).
- Do rods ek hi jodi ko jod sakti hain.
- Koi rod ek block ko usi se jod sakti hai (loop). Loop apne block ko do baar chhoota hai.

Function `closedFrames(n, rods, asks)` likho (Python aur C me: `closed_frames`). Ye har request ka ek count lautata hai.
