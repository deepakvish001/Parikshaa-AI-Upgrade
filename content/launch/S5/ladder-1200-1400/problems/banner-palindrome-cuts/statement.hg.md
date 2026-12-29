Tumhe ek word `s` diya hai. **`s` ko mirror tukdon me kaatne ka har tareeka print karo.**

**Mirror tukda** (palindrome) left se right aur right se left same padha jaata hai. `noon`, `aba`, `cc` aur har akela letter mirror tukda hai; `ab` aur `abca` nahi. Tukdon me har letter ek baar, order me aana chahiye, yaani jodne par wapas `s` bane.

Tareekon ka order: do tareekon ko left se tukda tukda milao. Jis pehle tukde par wo alag hon, **chhote** tukde wala tareeka pehle. `aab` ke liye `a a b`, `aa b` se pehle aata hai, kyunki pehle tukde `a` aur `aa` hain.

Kam se kam ek tareeka hamesha hota hai: har letter ke baad kaato.

`cutWays(s)` function likho (Python aur C me: `cut_ways`) jo tareeke lautaaye, har ek apne tukdon ko ek space se jod kar. Word me zyada se zyada 12 letters hain.
