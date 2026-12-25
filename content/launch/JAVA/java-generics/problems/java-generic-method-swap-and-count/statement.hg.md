Ek film unit ke paas `n` jagah wali do lists hain. **Call sheet** mein actors ke naam hain (`String[]`). **Costume rack** mein costume numbers (`Integer[]`). Ek hi actor ya number kai baar aa sakta hai.

**Do generic methods likho** jo dono arrays par chalein:

- `static <T> void swap(T[] items, int i, int j)`: index `i` aur `j` (`0` se gine hue) ke items adla badli karo.
- `static <T> int count(T[] items, T wanted)`: kitni jagahon par `wanted` ke **barabar value** wala item hai.

`main` likha hua hai. Uske commands jagah `1` se ginte hain aur tumhare method ko sahi index dete hain.
