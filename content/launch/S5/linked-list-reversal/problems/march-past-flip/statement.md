On sports day at Shanti Niketan Vidyalaya, the students of Class 7 walk in the march-past in one line. There are `n` students, numbered `1` to `n`. Student `h` walks first, and for every student `i`, `next[i]` is the student who walks right behind student `i`, or `0` if student `i` walks last. Student `i` carries a placard with the number `v[i]`.

Just before the march, Kulkarni ma'am wants one stretch of the line turned around. She says two **positions**, `l` and `r`, counted from the front of the line starting at `1`. The students at positions `l` to `r` must walk in the **opposite order**. Everyone before position `l` and after position `r` keeps their place.

For example, if the placards read `5 12 26 40 31 7` from the front, and `l = 2`, `r = 5`, then the new line reads `5 31 40 26 12 7`.

You get several lines. **For each one, print the placard numbers from the front after the change.**

Write a function `reverseBetween(nxt, n, head, l, r)` (in Python and C: `reverse_between`) that reverses positions `l` to `r` **by changing the links**, and returns the student who now walks first. The array `nxt` has one spare slot, `nxt[n + 1]`, which you may use as a **dummy** node in front of the head. You may build real nodes with pointers or references instead, or use the arrays `v` and `nxt` as the input gives them, where `0` plays the role of `nullptr` / `null`.

> **Note:** `l` and `r` are positions in the line, not student numbers. Position `1` is student `h`, position `2` is `next[h]`, and so on. When `l = 1`, the student who walks first changes.
