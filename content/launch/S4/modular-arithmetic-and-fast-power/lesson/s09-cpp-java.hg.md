Dono languages me ideas same hain. Farak types, kuch naamon aur 1 compiler extension me hai.

| kaam | C++ | Java |
|---|---|---|
| modulus | `const long long MOD = 1000000007;` | `static final long MOD = 1000000007L;` |
| 0..M − 1 me remainder | `(x % MOD + MOD) % MOD` | `Math.floorMod(x, MOD)` |
| M se neeche ki 2 values ka product | `long long` par `a * b % MOD` | `long` par `a * b % MOD` |
| 10^18 tak ke m ke mod me product | `(__int128) a * b % m` | double-and-add, ya dhyaan se `Math.multiplyHigh` |
| sabse neeche ka bit test karo aur hatao | `b & 1`, `b >>= 1` | `(b & 1) == 1`, `b >>= 1` |
| library se check | built in kuch nahi | `BigInteger.valueOf(a).modPow(...)`, dheema, sirf testing ke liye |
| 3 × 3 matrix | `array<array<long long, 3>, 3>` | `long[][]` |

**int guna int.** Dono languages me `int * int` `int` me nikalta hai, chahe tum use `long` me store karo. M se neeche `int a, b` ke saath `long x = a * b;` assignment se pehle overflow karta hai. Values `long long` ya `long` me rakho, ya pehle 1 factor cast karo: C++ me `(long long) a * b`, Java me `(long) a * b`.

**`1e9 + 7` aur `pow`.** C++ me `1e9 + 7` ek `double` hai. `const int MOD = 1e9 + 7;` compile hota hai aur exact hai, par `x % (1e9 + 7)` compile nahi hota. `<cmath>` ka `pow(a, b)` bhi `double` me chalta hai, aur uske bade results exact nahi hote. Modular power ke liye use kabhi mat use karo; `powMod` likho. Aur apne function ka naam kabhi `pow` mat rakho: wo library wale se takraata hai.

**`%` aur `Math.floorMod`.** Java ka `%` C++ jaisa hai: result me left side ka sign. `Math.floorMod(-7, 5)` 3 hai, aur wo `long` arguments bhi leta hai. C++ me aisa function nahi, to apna `norm` likho, jaisa hal kiya udaharan 1 karta hai.

**C++ me `__int128`.** `cout` `__int128` print nahi kar sakta. `% m` ke baad result ko waapas `long long` me cast karo, jaisa hal kiya udaharan 2 karta hai. Java me 128-bit type nahi, to hal kiye udaharan 2 ka uska version doubling loop use karta hai; dono same lines print karte hain.

**Test generator ke liye unsigned arithmetic.** Hal kiya udaharan 2 64 bits par multiply-and-add se 1000 pseudo-random pairs banata hai. C++ `unsigned long long` use karta hai, jahan overflow niyam se wrap hota hai. Java me unsigned `long` nahi, par uska `long` bhi overflow par wrap hota hai, aur `>>>` zeros andar laata hai, to `s >>> 34` wahi bits deta hai jo C++ ka `s >> 34`.

**Speed.** 60-step power ki 10^5 queries lagbhag 10^7 multiplications aur utne hi `%` hain: dono languages me ek second se kaafi kam. Har query par `BigInteger.modPow` har baar naye objects banata hai aur bahut dheema hai. Use sirf apne jawab check karne ke liye use karo.
