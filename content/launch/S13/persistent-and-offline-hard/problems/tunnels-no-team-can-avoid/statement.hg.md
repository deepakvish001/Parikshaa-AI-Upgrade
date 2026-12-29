**Kind `3` ke har event ke liye batao ki `a` se `b` ke har route par kitni khuli tunnels aati hain.** `n` caves aur `m` two-way tunnels `1` se `m` hain. Do tunnels same caves jod sakti hain.

Phir `q` events:

- `1 a b`: nayi tunnel, number `m + 1`, `m + 2` aise.
- `2 i`: tunnel `i` (abhi khuli) hamesha ke liye band.
- `3 a b`: `a` se `b` ke **har** route par padne wali khuli tunnels gino.

Khuli tunnels ka koi route na ho to `-1`. `a = b` ho to `0`. Saare events shuru se pata hain.

`weakTunnels(n, tunnels, events)` likho (Python aur C me: `weak_tunnels`) jo order me jawab lautaye.
