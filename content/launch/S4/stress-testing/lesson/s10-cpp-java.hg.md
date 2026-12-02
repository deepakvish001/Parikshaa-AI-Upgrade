Idea dono languages me same hai; tools alag hain.

| | C++ | Java |
|---|---|---|
| random numbers | `mt19937 rng(seed);` | `Random rng = new Random(seed);` |
| lo se hi tak ka number | `uniform_int_distribution<int>(lo, hi)(rng)`, dono kinaare shaamil | `lo + rng.nextInt(hi - lo + 1)`; `nextInt(b)` 0 se b - 1 tak deta hai |
| same seed, same numbers? | `mt19937`: haan, har jagah; distribution compilers ke beech alag ho sakta hai | haan, har JVM par |
| kamzor choice | `rand()`: `RAND_MAX` 32767 ho sakta hai, thoda jhukaav, 1 global state | `Math.random()`: koi seed nahi, to failing test dobara nahi ban sakta |
| 64-bit number | `mt19937_64` | `rng.nextLong()` |
| submit ki file me loop | `#ifdef LOCAL` ... `#endif`, `-DLOCAL` se compile | `if (args.length > 0 && args[0].equals("stress"))`, `java Main stress` se chalao |
| shell loop | tez: har run lagbhag 1 ms me shuru | dheema: har `java` start me lagbhag 0.1 s, to program ke andar wala loop chuno |
| jawab compare karna | numbers par `!=`; files par `cmp -s` | `long` par `!=`; `String` aur boxed values par `.equals` |
| overflow kab chhupta hai | signed overflow undefined behaviour hai; `-fsanitize=undefined` use pakadta hai | chupchaap ghoom jaata hai; sabse badi limits par ek test jodo |

2 aur baatein.

**Apne generator se shuffle karo.** n values ka random order banane ke liye C++ me usi `rng` ke saath `shuffle(v.begin(), v.end(), rng)` hai, aur Java me tumhare `Random` ke saath `Collections.shuffle(list, rng)`. C++ ka purana `random_shuffle` use mat karo: wo C++17 me hata diya gaya.

**Text waise compare karo jaise judge karta hai.** Agar output text hai, to kai judges line ke aakhir ke spaces ignore karte hain, aur `cmp -s` nahi karta. Tab shell me `diff -w` se compare karo, ya Java aur C++ me compare karne se pehle lines ke kinaare trim karo. Agar outputs numbers hain, to numbers compare karo, print hua text nahi.
