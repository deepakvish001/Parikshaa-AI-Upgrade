Wo sabse chhota time batao jisme operator bag ko junction `1` se junction `n` tak pakka pahuncha sake.

- `m` one-way belts; belt `i` `u` se `v`, `w` seconds.
- **Working** junction par operator belt chunta hai.
- **Faulty** junction par diverter **apni marzi ki koi bhi outgoing belt** par bhejta hai.
- Operator ke paas `k` overrides. Faulty junction par, **diverter chalne se pehle**, ek kharch karke belt khud chun sakta hai. Sirf us visit ke liye.
- `n` ke alawa bina outgoing belt wale junction par bag hamesha atka. `n` par pahunchte hi kaam khatam.

**Sabse chhota `T` batao jisme bag `T` seconds ke andar pakka `n` tak pahunche, diverters kuch bhi karein.** Pakka kar hi na sake to `-1`.

Function `guaranteedTime(n, k, faulty, belts)` likho (Python aur C me: `guaranteed_time`).
