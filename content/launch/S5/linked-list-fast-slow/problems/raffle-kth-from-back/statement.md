At the annual fest of the Nehru Nagar school, the lucky draw works in a funny way. Everyone with a ticket stands in one long line on the ground. Nobody can see the whole line; each person only knows who stands **right behind** them. People are numbered `1` to `n`, but the numbers are only labels: the line can be in any order.

`h` is the person at the front. For every person `i`, `next[i]` is the person right behind `i`, or `0` if `i` is the last.

The principal calls out a number `k`. The prize goes to the person who is **`k`-th from the back**: `k = 1` is the last person, `k = 2` the one in front of the last, and so on. If the line has fewer than `k` people, nobody wins this round.

**For each line, print the ticket number of the `k`-th person from the back, or `none` if the line has fewer than `k` people.**

Write a function `kthFromEnd(nxt, head, k)` that returns that person, or `0` if there is none. Walk the line **once**, without counting it first, and use `O(1)` extra memory. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** `k` can be bigger than `n`, up to `10^5`. When `k = n`, the answer is the person at the front; when `k = n + 1`, the answer is `none`.
