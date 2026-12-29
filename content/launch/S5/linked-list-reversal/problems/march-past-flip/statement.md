`n` students walk in one line, a linked list. Student `i` carries the placard number `v[i]`. **For each line, reverse the students at positions `l` to `r`, and print the placard numbers from the front.** Everyone before `l` and after `r` keeps their place.

For example, `5 12 26 40 31 7` with `l = 2`, `r = 5` becomes `5 31 40 26 12 7`.

Students are numbered `1` to `n`. Student `h` walks first, and `next[i]` is behind `i`, or `0` if `i` is last. `l` and `r` are positions counted from `1` at `h`, not student numbers: position `1` is `h`, position `2` is `next[h]`, and so on.

Write a function `reverseBetween(nxt, n, head, l, r)` (in Python and C: `reverse_between`) that reverses those positions **by changing the links**, and returns the student who now walks first (it changes when `l = 1`). `nxt` has one spare slot, `nxt[n + 1]`, which you may use as a **dummy** node in front of the head. You may build real nodes instead, or use `v` and `nxt` as given, where `0` plays the role of `nullptr` / `null`.
