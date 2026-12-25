`n` scouts campfire ke chaaron taraf ek ring me baithe hain, number `1` se `n`. Scout `i`, scout `i + 1` ke bagal me hai, aur scout `n`, scout `1` ke bagal me. Shuru me har scout akela ek troop hai, apne alag scarf rang ke saath.

Phir `q` cheezein ek ke baad ek hoti hain:

- `1 a b`: scouts `a` aur `b` ke troops milkar ek rang wala ek troop ban jaate hain. Agar wo pehle se ek troop hain, to kuch nahi badalta.
- `2 a`: scout `a` apna troop chhodkar akela troop ban jaata hai, naye rang ke saath. Baaki saath rehte hain. Agar wo pehle se akela hai, to kuch nahi badalta. Wo apni seat nahi badalta.

**Stretch** paas-paas ki seats ka sabse lamba block hai jiske saare scouts ek hi troop me hain. Agar poori ring ek troop hai, to wo 1 stretch hai.

**Har `q` event ke baad stretches ki ginti batao.**

Function `countStretches(n, events)` likho (Python aur C me: `count_stretches`) jo `q` numbers order me lautaye.
