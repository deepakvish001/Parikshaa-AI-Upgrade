**Class `LightBoard` likho**, jo `n` lamps mein se har ek ke **teen meters** rakhe. Sab `0` se shuru hote hain. Command ek number `x` deti hai, jisme fraction ho sakta hai. Har meter **apni** purani value se nayi value `v` nikalta hai (`SET`: `v = x`, `ADD`: `v = old + x`) aur use apne rule se rakhta hai:

- **dimmer**, `0` se `255`: ye kinaron par ruk jaata hai. `0` se neeche `0` rakhta hai, `255` se upar `255`. Fraction sabse paas wale whole number par round hota hai; theek aadha ho to **even** padosi par.
- **counter**, `0` se `255`: pehle fraction kaat diya jaata hai (zero ki taraf), phir number ghoom jaata hai, to `256` ban jaata hai `0` aur `-1` ban jaata hai `255`.
- **trim**, `-128` se `127`: wahi kaatna aur ghoomna, to `128` ban jaata hai `-128`.

Methods hain `new LightBoard(n)`, `set(i, x)`, `add(i, x)` aur `read(i)`, jo lamp `i` (`0 ≤ i < n`) ka array `[dimmer, counter, trim]` return karta hai. Aas paas ka program har command ke baad `read(i)` print karta hai.
