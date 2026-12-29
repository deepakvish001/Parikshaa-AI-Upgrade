**`Rock`, `Ship` aur `Mine` classes likho**, ek space game ke liye jisme takkar mein kya hoga ye dono objects ki kism milkar tay karti hai.

`SpaceObject` interface diya hua hai. Har object ki ek life hai, ek poora number.

- `life()` bachi hui life return karta hai.
- `lose(amount)` life mein se `amount` kam karta hai, aur life `0` se neeche kabhi nahi jaati.
- `meet(other)` tab call hota hai jab ye object `other` se takraata hai. Wo dono ka niyam chalata hai aur uska shabd return karta hai.
- `meetRock(rock)`, `meetShip(ship)`, `meetMine(mine)` wahi karte hain, jab pata ho ki doosra object rock, ship ya mine hai.

`Rock(size)`, `Ship(shield)` aur `Mine(power)` isi number ki life se shuru hote hain. Niyam wahi life lete hain **jo takkar se theek pehle thi**:

- rock aur rock: dono doosre ki life jitna khote hain. Shabd `crash`.
- rock aur ship: ship rock ki life jitna khota hai, aur rock ki life `0` ho jaati hai. Shabd `hit`.
- rock aur mine: rock mine ki life jitna khota hai, aur mine ki life `0` ho jaati hai. Shabd `blast`.
- ship aur ship: dono `1` khote hain. Shabd `bump`.
- ship aur mine: ship mine ki life ka **dugna** khota hai, aur mine ki life `0` ho jaati hai. Shabd `boom`.
- mine aur mine: kuch nahi badalta. Shabd `drift`.

Dono mein se kisse poocha gaya, isse kabhi fark nahi padta: `a.meet(b)` aur `b.meet(a)` wahi karte hain aur wahi shabd dete hain.

Program ke paas ek chauthi kism hai, `Cloud`, jiska chhahon methods mein apna jawab hai. **Jab tumhara object kisi aise object se mile jise tum nahi jaante, to use us object par `meetRock`, `meetShip`, `meetMine` mein se sahi wala call karna hai**, khud ko argument banakar, aur uska jawab return karna hai. Isliye kisi se class mat poocho.

Python mein methods ke naam `meet_rock`, `meet_ship` aur `meet_mine` hain.
