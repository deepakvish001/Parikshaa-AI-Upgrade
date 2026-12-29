**`n` scouts ki ring me har `q` event ke baad stretches ki ginti batao.**

- Scouts ke number `1` se `n` hain. Scout `i`, scout `i + 1` ke bagal me hai, aur scout `n`, scout `1` ke bagal me.
- Shuru me har scout akela ek troop hai, apne alag rang ke saath.
- `1 a b`: scouts `a` aur `b` ke troops milkar ek troop ban jaate hain. Agar wo pehle se ek troop hain, to kuch nahi badalta.
- `2 a`: scout `a` apna troop chhodkar akela troop ban jaata hai, naye rang ke saath. Baaki saath rehte hain. Pehle se akele scout par kuch nahi badalta. Koi seat nahi badalta.
- **Stretch** paas-paas ki seats ka sabse lamba block hai jiske saare scouts ek hi troop me hain. Agar poori ring ek troop hai, to wo 1 stretch hai.

Function `countStretches(n, events)` likho (Python aur C me: `count_stretches`) jo `q` numbers order me lautaye.
