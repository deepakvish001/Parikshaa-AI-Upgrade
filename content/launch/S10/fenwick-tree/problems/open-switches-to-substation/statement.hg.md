Point aur substation ke beech khule switches gino.

- `n` points tree banate hain, substation point `1`. Har doosre point `v` se ek line parent `p[v]` tak hai, jiska number chhota hai.
- Har line par switch hai. Shuru me saare **closed**.

`q` messages hain:

- `1 v`: `v` aur parent ke beech ka switch flip hota hai (closed se open, open se closed).
- `2 v`: substation se `v` tak ke path par kitne switches **open** hain?

**Har type 2 message ka jawab do.** Function `openSwitches(n, parent, ops)` likho (Python aur C me: `open_switches`).
