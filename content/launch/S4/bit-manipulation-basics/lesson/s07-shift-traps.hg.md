Shifts kisi bhi doosre bit operator se zyada galat jawab dete hain. Yahan ke har jaal ki jad ek hi hai: **left side ka type shift ki width tay karta hai**, aur literal `1` C++ aur Java dono me 32-bit `int` hai.

**Jaal 1: `1 << 31` aur `1 << 40`.**

- `1 << 31` sign bit par girta hai. Java me ye −2147483648 hai. C++ me C++20 se pehle ye undefined behaviour tha, aur C++20 se ye −2147483648 hai. Dono tarah se ye 2^31 = 2147483648 nahi hai.
- `1 << 40` width se zyada shift karta hai. C++ me `int` par 32 ya zyada ka shift count **undefined behaviour** hai: compiler 256, 0 ya kuch bhi de sakta hai, aur jawab `-O2` ke saath badal sakta hai. Java count ko mod 32 leta hai (wo count ke sirf neeche ke 5 bits use karta hai), to `1 << 40` hai `1 << 8` = 256, bina kisi warning ke. `long` ke liye Java count ko mod 64 leta hai.
- **Fix: 1 ko hilne se pehle 64-bit number banao.** C++ me `1LL << 40` aur Java me `1L << 40` likho. `(long long)(1 << 40)` bahut der se hai, kyunki shift pehle hi 32 bits me ho chuka hai.
- Har mask ke liye yahi: `x |= 1LL << i`, `x & (1LL << i)`, aur range mask `((1LL << len) - 1) << l`.
- `1LL << 63` `long long` ke sign bit par girta hai. Ye `LLONG_MIN` hai, negative (aur C++20 se pehle undefined). Agar sach me bit 63 chahiye, to C++ me `unsigned long long` ke saath `1ULL << 63` use karo; Java me `1L << 63` `Long.MIN_VALUE` hai. Zyada tar problems values 2^63 se neeche rakhti hain, to bits 0 se 62 kaafi hain.

**Jaal 2: negative number par `>>`.** Signed number ka right shift sign bit ko upar copy karta hai. Ye **arithmetic shift** hai: −20 >> 2 = −5, aur −1 >> 31 = −1. Java me ye defined hai, aur C++ me C++20 se (GCC aur Clang hamesha yahi karte the). Agar upar se 0s aane chahiye, yaani **logical shift**, to Java me `>>>` hai: −20 >>> 2 = 1073741819. C++ me `>>>` nahi hai: pehle unsigned type me cast karo, `(unsigned)x >> 2`. `while (x != 0) { ...; x >>= 1; }` jaisa loop negative x ke liye `>>` ke saath kabhi khatam nahi hota: x −1 par atak jaata hai. Java me `>>>` ya C++ me unsigned type use karo.

**Jaal 3: negative numbers ke liye `>>` division nahi hai.** −21 >> 2 = −6, kyunki shift neeche round karta hai. −21 / 4 = −5, kyunki division 0 ki taraf round karta hai. x ≥ 0 ke liye ye 2 same hain.

**Jaal 4: chhote types pehle `int` bante hain.** Kisi bhi bit operator se pehle Java me `byte`, `short` aur `char`, aur C++ me `char`, `signed char` aur `short`, `int` me promote hote hain, aur signed wala apna sign rakhta hai. To Java ka `byte b = (byte) 0xF0`, jo −16 hai, `b >> 4` = −1 deta hai, 15 nahi: sign bits saath aa gaye. Pehle mask karo: `(b & 0xFF) >> 4` = 15. `short` ke saath bhi yahi: `(short) 40000` −25536 hai, aur `s & 0xFFFF` 40000 wapas deta hai. Java ka `char` unsigned 16-bit type hai, to wo bina sign ke promote hota hai.

**Jaal 5: count 0 se width − 1 tak hona chahiye.** Negative count, ya `long long` par 64 ka count, C++ me undefined hai. Java `long` ke liye use mod 64 leta hai, jo defined hai par lagbhag kabhi wo nahi jo tumhara matlab tha.

Neeche ka shift program har case ek baar print karta hai, C++ aur Java me, same output ke saath. Line 6 dikhati hai ki Java ka `1 << 40` asal me kya hai, `1 << (40 & 31)` = 256. C++ program khud `1 << 40` print nahi kar sakta, kyunki wo line undefined hogi. Output ki har line padho aur pehle bolo ki tum kya expect karte ho.
