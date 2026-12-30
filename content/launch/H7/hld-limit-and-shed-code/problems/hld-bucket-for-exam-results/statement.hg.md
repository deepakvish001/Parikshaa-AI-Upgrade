**Ek class `Buckets` likho jo har student ke liye tay kare ki school board ki result site request ko abhi serve kare ya student ko rukne ko kahe.**

Result ke din kuch students lagataar refresh dabate hain. Isliye har student ka tokens ka ek bucket hai, aur request tabhi serve hoti hai jab bucket uska cost de sake.

Program ek `Buckets(size, tokens, seconds)` banata hai aur ek hi method call karta hai, `ask(user, now, cost)`. `now` poore seconds me samay hai; wo kabhi peeche nahi jaata.

- Student ki pehli request tak uska bucket **bhara** hota hai, `size` tokens ke saath.
- Bucket me har `seconds` seconds me `tokens` tokens aate hain, barabar raftaar se: `t` seconds me `t * tokens / seconds`, aur **token ka hissa bhi gina jaata hai**. Bucket me `size` se zyada kabhi nahi hota; jo na samaye wo gaya.
- Bucket me `cost` ya zyada tokens hon, to `cost` nikaalo aur `0` lautao: serve hui.
- Warna kuch mat nikaalo aur **wait** lautao: kam se kam kitne poore seconds baad bucket me `cost` ya zyada tokens ho jaayenge, agar ye student tab tak koi request na kare.

Ek student ki request doosre student ke bucket ko kabhi nahi chhooti.

**Sirf poore numbers me kaam karo.** Token ka har hissa exact rakho: use na round karo, na chhodo, aur float mat lo. 5 seconds me 2 tokens hon, to 1 second me exactly 2/5 token aata hai, aur ek-ek second par aayi 5 requests ke baad bhi iska koi hissa gum nahi hona chahiye.

**Java, C++ aur JavaScript me.**

- Java aur C++: `ask` ek `long` (`long long`) lautata hai; served ho to `0`.
- JavaScript: har number float hai, par 2^53 tak ke whole numbers exact hain. `/` se fraction aa sakta hai, isliye whole numbers me hi hisaab karo.
