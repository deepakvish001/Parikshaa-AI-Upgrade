Do generic methods likho jo `String[]` aur `Integer[]` dono par chalein:

- `static <T> void swap(T[] items, int i, int j)`: index `i` aur `j` (`0` se) ke items badlo.
- `static <T> int count(T[] items, T wanted)`: kitni jagah `wanted` ke **value mein barabar** item hai.

`n` jagah wali do arrays actor names ki call sheet aur costume numbers ka rack hain, aur ek hi naam ya number kai baar aa sakta hai. `main` likha hua hai; uski commands jagah `1` se ginti hain aur sahi index deti hain.
