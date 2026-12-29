`n` students line me cards `a[0]`, `a[1]`, ..., `a[n-1]` pakde khade hain, aage se peechhe. Number `x` ke hisaab se line badlo:

- **`x` se chhote** cards aage wale hisse me;
- **`x` ke barabar** cards beech me;
- **`x` se bade** cards peechhe.

Har hisse ke andar purana order rehta hai (**stable** split). `x` kai cards par, ek par, ya kisi par nahi ho sakta, aur koi hissa khaali ho sakta hai.

**Nayi line print karo, phir teeno hisson ke students ki ginti.**

`stableThreeWay(a, x, cnt)` function likho (Python aur C me: `stable_three_way`) jo nayi line lautaaye aur `cnt` me teeno size bhare. Python me `(res, cnt)` return karo. C me ye `n` bhi leta hai aur array `res` me likhta hai. Extra arrays use kar sakte ho.
