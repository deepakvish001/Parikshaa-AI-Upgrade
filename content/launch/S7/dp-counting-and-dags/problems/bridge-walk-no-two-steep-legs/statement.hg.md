Platform `1` se platform `n` tak ka sabse chhota allowed route aur us lambai wale routes ki ginti batao.

- `n` platforms aur `m` one-way legs hain. Leg `i` `a[i]` se `b[i]` jaati hai, `len[i]` metre lambi, `steep[i]` steep ke liye `1` aur flat ke liye `0`.
- Chhode hue platform par koi wapas nahi aata.
- Route me **do steep legs ek ke turant baad doosri kabhi nahi**.
- Do routes alag hain agar legs ki list alag ho.

**Sabse chhoti lambai aur aise routes ki ginti modulo `1000000007` lautao.** Koi allowed route na ho to lambai `-1` aur ginti `0`.

Function `shortestWalk(n, a, b, len, steep)` likho (Python aur C me: `shortest_walk`).
