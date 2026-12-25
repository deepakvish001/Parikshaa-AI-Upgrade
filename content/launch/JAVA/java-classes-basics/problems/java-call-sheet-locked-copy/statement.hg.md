Ek film ke din mein `n` scenes hain, aur sabke shooting minutes mil kar **kabhi `limit` se zyada nahi** hone chahiye.

**Class `CallSheet` likho.** Class ke andar scenes `0` se numbered hain.

- `new CallSheet(int[] minutes, int limit)`: diye gaye minutes limit ke andar hain.
- `boolean change(int i, int m)`: scene `i` ko theek `m` minute do. Agar naya total limit paar kare to kuch mat badlo aur `false` return karo.
- `int minute(int i)`, `int total()`.
- `int[] minutes()`: saare scenes ke minutes.

Baaki program arrays ke saath kuch bhi kare, rule tootna nahi chahiye. Diya hua program **ek array `plan` se do sheets** banata hai, baad mein `plan` mein likhta hai, aur `minutes()` se mile arrays mein bhi likhta hai. Inme se kuch bhi sheet ko nahi badalna chahiye: sirf `change` badal sakta hai.
