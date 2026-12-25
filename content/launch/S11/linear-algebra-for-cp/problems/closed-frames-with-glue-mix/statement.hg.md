Ek joiner ke model me `n` corner blocks aur `m` rods hain. Rod `i` blocks `u` aur `v` ko jodti hai aur glue mix `w` se chipki hai. Do rods ek hi jodi ko jod sakti hain, aur koi rod ek block ko usi se jod sakti hai (loop).

**Frame** rods ka koi bhi set hai (khaali bhi) jisme har block ko rod ke **even** sire chhoote hain. Loop apne block ko do baar chhoota hai. Frame ka **mix** uski rods ke glue mixes ka XOR hai (khaali frame ka `0`).

**Har `q` maangi gayi value `t` ke liye, un frames ko gino jinka mix theek `t` hai, modulo 1000000007.**

Function `closedFrames(n, rods, asks)` likho (Python aur C me: `closed_frames`). Ye har request ka ek count lautata hai.
