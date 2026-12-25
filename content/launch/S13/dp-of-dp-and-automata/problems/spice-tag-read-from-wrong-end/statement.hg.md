Ek masale ke store me har bori par ek tag hai jisme base `B` ke theek `L` digits hain. Digits `0` se `B - 1` tak hain, pehle digit ki place value sabse badi hai, aur tag zeros se shuru ho sakta hai. Yaani tag `0` se `B^L - 1` tak ka ek number `x` hai.

Har tag ke liye clerk **check number** `y = k · x + c` nikaalta hai, aur use base `B` ke theek `L` digits me likhta hai, zaroorat ho to aage zeros lagakar. Agar `y` ko `L` se zyada digits chahiye, to is tag ka koi check number nahi hai.

Ek naya helper tag ko ulti taraf se padhta hai, to use digits ulte kram me dikhte hain. Tag **risky** hai agar uska check number hai, aur ulta tag aur check number `L` jagahon me se **zyada se zyada `t`** jagahon par alag digits rakhte hain.

**Risky tags gino**, modulo `1000000007`.

Function `riskyTags(B, L, k, c, t)` likho (Python aur C me: `risky_tags`) jo ye number lautaye.
