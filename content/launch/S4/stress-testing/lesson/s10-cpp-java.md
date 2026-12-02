The idea is the same in both languages; the tools differ.

| | C++ | Java |
|---|---|---|
| random numbers | `mt19937 rng(seed);` | `Random rng = new Random(seed);` |
| a number from lo to hi | `uniform_int_distribution<int>(lo, hi)(rng)`, both ends included | `lo + rng.nextInt(hi - lo + 1)`; `nextInt(b)` gives 0 to b - 1 |
| same seed, same numbers? | `mt19937`: yes everywhere; the distribution may differ between compilers | yes, on every JVM |
| the weak choice | `rand()`: `RAND_MAX` can be 32767, a little bias, 1 global state | `Math.random()`: no seed, so a failing test cannot be made again |
| a 64-bit number | `mt19937_64` | `rng.nextLong()` |
| a loop in the submitted file | `#ifdef LOCAL` ... `#endif`, compiled with `-DLOCAL` | `if (args.length > 0 && args[0].equals("stress"))`, run as `java Main stress` |
| the shell loop | fast: each run starts in about 1 ms | slow: each `java` start costs about 0.1 s, so prefer the in-program loop |
| comparing answers | `!=` on numbers; `cmp -s` on files | `!=` on `long`; `.equals` on `String` and boxed values |
| when overflow hides | signed overflow is undefined behaviour; `-fsanitize=undefined` finds it | it wraps around silently; add a test at the largest limits |

2 more points.

**Shuffle with your generator.** To make a random order of n values, C++ has `shuffle(v.begin(), v.end(), rng)` with the same `rng`, and Java has `Collections.shuffle(list, rng)` with your `Random`. Do not use the old `random_shuffle` in C++: it is removed in C++17.

**Compare text the way the judge does.** If the output is text, many judges ignore spaces at the end of a line, and `cmp -s` does not. Then compare with `diff -w` in the shell, or trim the ends of the lines before you compare in Java and C++. If the outputs are numbers, compare the numbers, not the printed text.
