Ek town ko bijli substation se milti hai, jo point `1` hai. Kul `n` points hain, aur baaki har point `v` ek line se apne parent point `p[v]` se juda hai, jiska number chhota hai. To lines ek tree banati hain. Har line par ek switch hai. Shuru me saare switch **band (closed)** hain.

`q` messages aate hain:
- `1 v`: lineman `v` aur uske parent ke beech ki line ka switch palatta hai (closed se open, open se closed).
- `2 v`: substation se point `v` tak ke raaste par kitne switch **khule (open)** hain?

**Type 2 ke har message ka jawab do.** Function `openSwitches(n, parent, ops)` likho (Python aur C me: `open_switches`).
