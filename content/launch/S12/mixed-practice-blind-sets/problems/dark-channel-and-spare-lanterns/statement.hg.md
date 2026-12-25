Do islands ke beech ek sea channel cells `1` se `L` me bata hai. `n` fixed lamps hain. Lamp `i` cell `x[i]` me hai aur minute `s[i]` par on hota hai. Uske baad uski roshni har minute dono taraf ek cell failti hai: minute `t ≥ s[i]` par wo `x[i] - (t - s[i])` se `x[i] + (t - s[i])` tak ke cells roshan karta hai.

Harbour office ke paas `k` spare laalten bhi hain. Har ek ko tum kisi bhi cell me rakh sakte ho. Sab minute `0` par on hoti hain aur usi tarah failti hain.

**Wo pehla minute batao jab channel ka har cell roshan ho,** jab spare laalten sabse achhi tarah rakhi jaayein. Jagah saare lamps aur unke on hone ke minute jaankar chuno.

Function `firstBrightMinute(L, k, x, s)` likho (Python aur C me: `first_bright_minute`) jo ye minute lautaye.
