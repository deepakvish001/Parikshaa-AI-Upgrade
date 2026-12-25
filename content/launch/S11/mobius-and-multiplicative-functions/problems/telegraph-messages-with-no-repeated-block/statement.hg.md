Ek purane telegraph office me `k` keys hain. Key `i` dabane par ek signal jaata hai jo `len_i` seconds chalta hai. **Message** key presses ki ek sequence hai, aur uska duration un lengths ka sum hai. Do keys alag signal hain, chahe unki length barabar ho.

Message **echo** hai agar wo ek chhote message ko lagataar do ya zyada baar likhne se banta hai. Jaise keys `a` aur `b` ho to `abab` echo hai aur `abba` nahi.

**Total duration theek `T` seconds wale un messages ko gino jo echo nahi hain, modulo `1000000007`.** Agar koi message theek `T` seconds ka nahi banta, to jawab `0` hai.

Function `freshMessages(lengths, T)` likho (Python aur C me: `fresh_messages`).
