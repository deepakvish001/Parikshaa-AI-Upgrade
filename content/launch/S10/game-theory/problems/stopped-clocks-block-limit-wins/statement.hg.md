Wo block limits gino jinke liye clock flip game me doosra player jeetta hai.

- Clocks `1, 2, 3, ...` numbered hain, shuru me sab chal rahe.
- Game se pehle `m` rounds: har ek me `l` aur `r` chun kar `l` se `r` tak har clock **flip** hota hai (chalta ↔ band).
- Ek **limit** `L` tay hoti hai. Ek turn me lagataar **zyada se zyada `L`** clocks ka block chuno jiska **sabse right wala clock band** ho, aur block ka har clock flip karo.
- Jiske paas chunne ko band clock nahi wo haarta hai. Dono sabse achha khelte hain.

**`1` se `M` tak ke wo limits `L` gino jinme doosre number par chalne wala jeetta hai.** Har `L` ke liye game un hi clocks se shuru hota hai.

Function `countLimits(m, big, ranges)` likho, jahan `big` `M` hai (Python aur C me: `count_limits`).
