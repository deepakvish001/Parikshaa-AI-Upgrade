`int` me 32 bits hain. Ye -2147483648 se 2147483647 tak rakhta hai, lagbhag ±2.1 · 10^9. C++ ka `long long` aur Java ka `long` 64 bits ke hain: lagbhag ±9.2 · 10^18. Kinare ke paar kuch bhi **overflow** hota hai.

Java me `int` aur `long` **wrap around** karte hain: upar ke paar aap neeche ke paas pahunchte ho, ek tay niyam se. C++ me signed overflow UB hai. Hamari machine par GCC ne bhi aksar wrap kiya, par optimiser maan sakta hai ki overflow kabhi nahi hota aur aapka likha check hata sakta hai.

Sabse zyada kaatne wale jaal:

- **Product `int` me banta hai, phir chauda hota hai.** 2 `int`s ke saath `long long l = a * b;` (Java me `long l = a * b;`) me multiply `int` me chalta hai. Sirf toota hua result 64 bits me copy hota hai. Pehle 1 side chauda karo: `1LL * a * b` ya `(long) a * b`.
- **Theek kinare par.** `int(1e9) * 2` 2000000000 hai. Ye ab bhi fit hota hai, top se sirf 147483647 neeche. `int(1e9) * 3` nahi hota.
- **`0` ke saath `accumulate`.** Start value sum ka type tay karti hai, to `accumulate(v.begin(), v.end(), 0)` `int` me jodta hai. `0LL` likho.
- **Range ka beech.** `(l + r) / 2` tab overflow hota hai jab `l + r` top ke paar jaata hai. `l + (r - l) / 2` bada sum kabhi banata hi nahi.
- **Sabse chhote `int` ka `abs`.** +2147483648 `int` me hai hi nahi, to Java me `Math.abs(Integer.MIN_VALUE)` -2147483648 deta hai, aur C++ me `abs(INT_MIN)` UB hai.

Toote versions, `a = b = 100000`, 10^9 ki 3 values, `l = 2000000000` aur `r = 2100000000` ke liye:

```text
Java (OpenJDK 21, defined wrap-around):
long l = a * b: 1410065408
int sum: -1294967296
(lo + hi) / 2: -97483648
Math.abs(Integer.MIN_VALUE): -2147483648

C++ (GCC 13 -O2, x86-64, undefined behaviour):
long long l = a * b: 1410065408
accumulate(..., 0): -1294967296
(lo + hi) / 2: -97483648
abs(INT_MIN): -2147483648
```

Neeche ka program yahi kaam surakshit tareeke se karta hai.

> **Note:** `-Wall -Wextra` ke saath compile karo. `int(1e9) * 3` par GCC ne kaha "integer overflow in expression of type 'int'". Variables ke beech overflow par ye warn nahi kar sakta, to aadat aapki honi chahiye: jab 2 values 10^5 ya zyada tak ja sakti hain, 64 bits me multiply karo.
