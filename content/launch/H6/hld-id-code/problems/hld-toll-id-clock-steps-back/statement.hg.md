**Ek class `TollIds` likho jo toll booth par har gaadi ko id de. Koi id kabhi dobara nahi aani chahiye, chahe booth ki ghadi peeche chali jaaye.**

Program har booth ke liye ek `TollIds(epoch, booth_bits, seq_bits, booth, slip)` banata hai. Samay poore milliseconds me hai; ghadi `slip` tak peeche ho to chalega. Sabse upar ke bits se sabse neeche tak id ye hai: samay minus `epoch`, phir `booth` jo `booth_bits` bits me hai, phir sequence number jo `seq_bits` bits me hai.

`make(now)` ek id lautata hai, ya number `-w`, jiska matlab hai "abhi id nahi, `w` milliseconds baad phir poocho". Booth `last` yaad rakhta hai, yaani apni sabse nayi id ke andar ka samay, aur us id ka sequence number. Niyam upar se dekho, aur jo sabse pehle lagu ho wahi lo:

1. **Pehli call hai, ya `now`, `last` ke baad hai:** id me samay `now` aur sequence number 0 hai.
2. **`now`, `last` se peeche hai, aur `slip` se zyada peeche:** `-w` lautao, jahan `w = last - now`.
3. **`now`, `last` ke barabar hai, ya usse peeche hai par `slip` se zyada nahi:** id me samay `last` hai, `now` nahi, aur agla sequence number. Agar samay `last` par sabse bada sequence number `2^seq_bits - 1` lag chuka hai, to `-w` lautao, jahan `w = last + 1 - now`.

Id dene ke baad uska samay aur sequence number yaad rakho. `-w` ke baad yaad rakhi baaton me **kuch mat badlo**. Booth ki agli call kabhi bhi aa sakti hai, bataye samay se pehle ya baad me.

**Java, C++ aur JavaScript me.**

- Java aur C++: ids aur times `long` (`long long`) hain, aur `make` bhi yahi type lautata hai.
- JavaScript: ids 2^53 se aage jaati hain, isliye yahan **har** number `BigInt` (`5n`) hai: jo constructor aur `make` ko milta hai aur jo `make` lautata hai.
- `booth_bits` aur `seq_bits` ke naam `boothBits` aur `seqBits` hain.
