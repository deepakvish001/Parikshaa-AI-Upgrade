Zoo ke ek gol track par `n` enclosures hain, kram se `0` se `n - 1` tak. Ek automatic food cart minute `0` par enclosure `0` se chalti hai. Har minute wo theek `k` enclosures aage kood jaati hai, track par ghoomte hue. To minute `t` par wo enclosure `(k × t) mod n` par hoti hai.

Har kood ke ant me cart jahan hoti hai wahan khaana girati hai, aur minute `0` par enclosure `0` par bhi.

`m` enclosures me bhookhe jaanwar hain.

**Wo pehla minute batao jab tak saare `m` bhookhe enclosures ko khaana mil chuka ho.** Kisi bhookhe enclosure ko kabhi na mile to jawab `-1` hai.

Function `lastFed(n, k, hungry)` likho (Python aur C me: `last_fed`) jo ye minute lautaye.
