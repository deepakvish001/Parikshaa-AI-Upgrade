It is Diwali at Godavari Girls Hostel, and the decoration team is putting up a long string of coloured bulbs along the balcony. There are `n` bulbs with numbers `1` to `n`. `h` is the bulb at the plug end, and for every bulb `i`, `next[i]` is the bulb after bulb `i` on the wire, or `0` if bulb `i` is the last.

Meenal, who leads the team, wants a pattern. Counting from the plug end, she cuts the string into groups of `k` bulbs. Then she goes group by group: **group 1 is flipped** (its bulbs come in the opposite order), **group 2 is kept** as it is, **group 3 is flipped**, group 4 is kept, and so on. The groups keep their places.

The last group can have **fewer than `k` bulbs**. It still **follows its turn**: if it is an odd-numbered group, it is flipped; if it is even-numbered, it stays as it is.

For example, if the string is `6 2 8 1 4 7 3 5` and `k = 3`, the groups are `6 2 8`, `1 4 7` and `3 5`. The new string is `8 2 6 1 4 7 5 3`.

You get several strings. **For each one, print the bulb numbers in the new order, from the plug end.**

Write a function `flipAlternate(nxt, head, k)` (in Python and C: `flip_alternate`) that changes the links so the string is in the new order, and returns the new bulb at the plug end. Do not build a new list: change the links. You may build real nodes with pointers or references, or use the array `nxt` as the input gives it, where `0` plays the role of `nullptr` / `null`.

> **Note:** Strings can have `10^5` bulbs and `k` can be large. Each bulb should be touched only a few times.
