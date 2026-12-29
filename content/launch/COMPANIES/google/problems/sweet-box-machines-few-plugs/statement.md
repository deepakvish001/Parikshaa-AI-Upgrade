A shop must pack `T` boxes. It owns `n` machines but has only `k` plugs, so it picks **at most `k` machines** before minute `0` and never changes them. **Find the smallest number of minutes after which at least `T` boxes can be packed.**

- Machine `i` is described by `t`, `b` and `r`.
- It needs `t` minutes for one box.
- After every `b` boxes in a row it must cool for `r` minutes, and then it starts again.
- All picked machines start at minute `0` and work side by side.
- A box counts only when it is fully packed.

Write the function `minMinutes(k, T, machines)` (in Python and C: `min_minutes`) that returns this number.
