The habits of this chapter are the same in both languages. What differs is how you keep your **snippet library**: the small pieces of code you have already debugged once, so that you never write them from scratch under the clock.

The rule: **after every upsolve, ask "which piece did I write slowly or wrongly?", and put the fixed version in the library with a tiny test.** Good candidates: the closed binary-search template, fast input, rounding division, a prefix-sum builder, a modular power.

| | C++ | Java |
|---|---|---|
| shape of a snippet | header-like: free functions in a file such as `snippets/div.h`, pasted above `main` | a small `static final class`, such as `Div`, pasted inside `Main` |
| the tiny test | a `main` that runs fixed cases and prints ok or FAIL | a `static int test(...)` method inside the same class |
| names | avoid names that `std` already has, such as `gcd`, `lcm` and `count`: use `div_floor` | no clash: `Div.floor` lives in its own class |
| use the built-in first | `std::gcd` and `std::lcm` (C++17), `__builtin_popcountll` | `Math.floorDiv`, `Math.floorMod`; `Math.ceilDiv` only from Java 18 |

The programs below are 1 snippet from such a library, with its test. It was added after an upsolve where `-7 / 2` gave -3 and the answer needed -4: both C++ and Java round a division toward 0, so negative values need care. Both versions print the same 9 lines.

3 rules keep the library worth having:

- **1 snippet, 1 test.** When you change a snippet, run its test before the next contest.
- **Small and plain.** A snippet you cannot read in 10 seconds is a snippet you will not trust in a contest.
- **Say why it exists.** 1 comment line: which bug it prevents. That line is a mistake-log row that lives in your code.
