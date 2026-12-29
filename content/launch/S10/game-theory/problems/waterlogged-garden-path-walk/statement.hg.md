Path par marker wale game ki sabse chhoti winning pehli move nikaalo.

- Path me tiles `0, 1, ..., n` hain, gate tile `0` par. Kuch tiles paani me hain.
- Ek shared marker tile `n` se shuru hota hai. Meera aur Kabir baari baari chalte hain, Meera pehle.
- Ek turn use tile `x` se `x - d` par le jaata hai, `1 ≤ d ≤ k` aur `x - d ≥ 0`.
- Wo geeli tiles ke **upar se jump** kar sakta hai, par kisi par **ruk nahi** sakta.
- Jiske paas allowed move nahi wo haarta hai. Dono sabse achha khelte hain.

**Meera pehli turn me kitni tiles `d` chale ki uski jeet pakki ho, ye batao.** Kai hon to sabse chhota do. Koi na ho to `0` do.

Function `shortestWin(n, k, path)` likho (Python aur C me: `shortest_win`). `path[i]` sookhi tile ke liye `.` aur geeli ke liye `#` hai.
