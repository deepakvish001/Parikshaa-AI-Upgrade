Riya ke school me computer club hai, aur is hafte lab ke board par likha hai: **har number ko binary me likho**. Binary me har digit `0` ya `1` hota hai, aur har jagah apni daayi jagah se dugni keemat ki hoti hai: `1101` matlab `8 + 4 + 0 + 1 = 13`.

`n` ka aakhri binary digit `n % 2` hai, aur usse pehle ke digits `n / 2` (integer division) ka binary roop hain. To `n` ka binary roop hai "`n / 2` ka binary roop, phir `n % 2`".

Tumhe `t` numbers milte hain. Har `n` ke liye **uska binary roop print karo**, shuru me koi faltu zero nahi. Number `0` ko `0` likha jaata hai.

Digits ke liye ek recursive function likho, koi loop nahi:

- `toBinary(n, bits)` `n` ke binary digits `bits` me jodta hai.
- Agar `n ≥ 2`, to pehle ye `toBinary(n / 2, bits)` ko bulata hai.
- Phir, us call ke **baad**, ye aakhri digit `n % 2` jodta hai.

`n` `10^18` jitna bada ho sakta hai, isliye 64-bit numbers lo (C++ me `long long`, Java me `long`, JavaScript me `BigInt`). Recursion zyada se zyada 60 calls gehri jaati hai.
