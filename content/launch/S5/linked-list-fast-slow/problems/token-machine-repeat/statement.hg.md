Ek machine `0` se `m − 1` tak ka token `x` dikhati hai. Har press par `x` ki jagah aata hai

`f(x) = (x · x + c) mod m`

Shuru token `x0` hai (press `0`). Press `1` `f(x0)` dikhata hai, press `2` `f(f(x0))`, aur aage isi tarah. Kabhi na kabhi koi token dobara aata hai, aur phir tokens hamesha usi loop me ghoomte hain.

**Har machine ke liye wo pehla press print karo jo pehle dikh chuka token dikhaye, aur loop me alag tokens ki ginti.**

Jaise `m = 11`, `c = 1`, `x0 = 3` par screen `3, 10, 2, 5, 4, 6, 4, 6, …` dikhati hai. Press `6` phir `4` dikhata hai, aur loop `4, 6` hai, isliye jawab `6` aur `2`.

Do functions likho:

- `nextToken(x, c, m)` (Python aur C me: `next_token`) `f(x)` lautaaye;
- `repeatInfo(x0, c, m)` (Python aur C me: `repeat_info`) dono jawab lautaaye.

- `x · x` lagbhag `10^18` tak ho sakta hai: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
- Loop `x0` se hi shuru ho sakta hai, aur ek hi token ka ho sakta hai (`f(x) = x`).
- Sequence bahut lambi ho sakti hai, isliye har token ki list ya set nahi, sirf kuch variables rakho. Do pointers `x → f(x)` par linked list jaise hi chalte hain.
