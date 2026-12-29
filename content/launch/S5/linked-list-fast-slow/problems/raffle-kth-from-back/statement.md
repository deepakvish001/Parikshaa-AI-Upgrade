People with raffle tickets stand in a line, which is a linked list. **For each line, print the ticket number of the `k`-th person from the back, or `none` if the line has fewer than `k` people.** `k = 1` is the last person, `k = 2` the one in front of the last.

People are numbered `1` to `n` as labels. `h` is the person at the front, and `next[i]` is the person right behind `i`, or `0` if `i` is the last.

Write a function `kthFromEnd(nxt, head, k)` that returns that person, or `0` if there is none. Walk the line **once**, without counting it first, with `O(1)` extra memory. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** `k` can be bigger than `n`, up to `10^5`. When `k = n`, the answer is the front person; when `k = n + 1`, it is `none`.
