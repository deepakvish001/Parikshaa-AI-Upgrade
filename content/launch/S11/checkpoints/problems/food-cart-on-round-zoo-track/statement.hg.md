Wo pehla minute batao jab tak saare `m` bhookhe enclosures ko khaana mil chuka ho.

- Gol track par `n` enclosures hain, `0` se `n - 1` tak.
- Food cart minute `0` par enclosure `0` se chalti hai. Har minute wo theek `k` enclosures aage koodti hai, to minute `t` par wo `(k × t) mod n` par hoti hai.
- Har kood ke ant me jahan hoti hai wahan khaana girati hai, aur minute `0` par enclosure `0` par bhi.

Function `lastFed(n, k, hungry)` likho (Python aur C me: `last_fed`). **Wo minute return karo, ya `-1` agar kisi bhookhe enclosure ko kabhi khaana na mile.**
