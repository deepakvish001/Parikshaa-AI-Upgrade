A rake of coaches is a linked list starting next to the engine. **For each rake, remove the middle coach and print the codes of the coaches left, from the engine to the end, or `empty` if none is left.**

Coaches are numbered `1` to `n` as labels. The coach next to the engine is at place 1, the one behind it at place 2, and so on. `h` is the coach next to the engine, and `next[i]` is the coach right behind `i`, or `0` if `i` is the last.

With an even number of coaches there are two middles: take the **first** one, nearer the engine. So the removed coach is at place `(n + 1) / 2` (integer division).

Write a function `deleteMiddle(nxt, head)` that removes it **only by changing `next` links** and returns the coach next to the engine afterwards (`0` if none). Walk the list **once** with `O(1)` extra memory. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** For `n = 2` the coach next to the engine itself goes, and the answer starts at the second coach.
