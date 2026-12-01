Navodaya Vidyalaya ki inter-house cricket league me Pillai sir score ek purani 1980s wali machine par rakhte hain. Machine apne sums **prefix** form me leti hai (ise Polish notation bhi kehte hain): har operator apne do operands se **pehle** likha jaata hai.

To `- 9 4` ka matlab `9 - 4` hai, aur `* + 2 3 4` ka matlab `(2 + 3) * 4` hai. Brackets kabhi nahi chahiye, kyunki har operator khud batata hai ki uske operands kahan hain: uske baad ka pehla poora expression **left** operand hai, aur uske baad ka agla poora expression **right** operand hai.

Tumhe `t` lines milti hain. Har line ek prefix expression hai. Uske tokens single spaces se alag hain. Ek token ya to `0` se `1000000` tak ka poora number hai, ya operators `+`, `-`, `*` me se ek. **Har line ke liye expression ki value print karo.**

Ek function `evaluatePrefix(tokens)` likho (Python aur C me: `evaluate_prefix`) jo ek line ki value lautaye.

Do baaton ka dhyan rakho:

- Order maayne rakhta hai: `- 9 4` ka jawab `5` hai, `-5` nahi.
- Ek number me kai digits ho sakte hain, aur beech ki values `10^18` jitni badi ya `-10^18` jitni chhoti ho sakti hain. 64-bit integers lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
