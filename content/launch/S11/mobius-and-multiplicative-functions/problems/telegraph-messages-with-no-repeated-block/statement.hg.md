`k` keys hain, aur key `i` ek signal bhejti hai jo `len_i` seconds chalta hai. **Total duration theek `T` seconds wale un messages ko gino jo echo nahi hain, modulo `1000000007`.**

- **Message** key presses ki sequence hai, aur uska duration un lengths ka sum hai.
- Do keys alag signal hain, chahe unki length barabar ho.
- Message **echo** hai agar wo ek chhote message ko lagataar do ya zyada baar likhne se banta hai. Keys `a` aur `b` ho to `abab` echo hai aur `abba` nahi.
- Agar koi message theek `T` seconds ka nahi banta, to jawab `0` hai.

Function `freshMessages(lengths, T)` likho (Python aur C me: `fresh_messages`).
