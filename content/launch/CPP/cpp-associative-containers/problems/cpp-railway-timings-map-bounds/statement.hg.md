Ek chhota railway station time board rakhta hai. Har departure ka ek time `t` (number, bada matlab baad mein) aur ek train number hai. Ek time par **zyada se zyada ek train** hai.

**Class `Timetable` likho** jisme ye functions hon:

- `void put(int t, int train)`: time `t` par train set karo. `t` par pehle se train ho to wo badal jaati hai.
- `int fromTime(int t) const`: sabse pehle time `≥ t` ki train.
- `int afterTime(int t) const`: sabse pehle time `> t` ki train.
- `int uptoTime(int t) const`: sabse baad ke time `≤ t` ki train.
- `int cancel(int a, int b)`: `a ≤ time ≤ b` wali har departure hatao aur hatayi gayi ginti return karo. `a ≤ b` hona pakka hai.

Teeno sawal aisi train na hone par `-1` return karte hain. Class ke aas paas ka program likha hua hai.
