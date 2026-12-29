**Risky tags gino**, modulo `1000000007`.

- Tag me base `B` ke theek `L` digits hain. Digits `0` se `B - 1` tak hain, pehle digit ki place value sabse badi hai, aur tag zeros se shuru ho sakta hai. Yaani tag `0` se `B^L - 1` tak ka number `x` hai.
- Uska **check number** `y = k · x + c` hai, jo base `B` ke theek `L` digits me likha jaata hai, zaroorat ho to aage zeros ke saath. `y` ko `L` se zyada digits chahiye to koi check number nahi.
- Tag **risky** hai agar uska check number hai, aur ulta tag (`x` ke digits ulte kram me) aur check number `L` jagahon me se **zyada se zyada `t`** jagahon par alag digits rakhte hain.

Function `riskyTags(B, L, k, c, t)` likho (Python aur C me: `risky_tags`) jo ye number lautaye.
