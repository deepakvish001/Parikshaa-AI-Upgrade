At the Itarsi railway yard, the shunting team checks each rake before it leaves. A rake is a line of coaches coupled one behind the other, starting next to the engine. Each coach has a code painted on it, and the yard log only says which coach is coupled **right behind** each coach. Coaches are numbered `1` to `n`, but the numbers are only labels: the rake can be in any order.

`h` is the coach next to the engine. For every coach `i`, `next[i]` is the coach coupled right behind `i`, or `0` if `i` is the last.

Today the wheel inspector wants the **middle** coach of every rake sent to the pit line. Count the places from the engine: coach `h` is at place 1, the one behind it at place 2, and so on. With an odd number of coaches there is one middle. With an even number there are two, and the inspector takes the **first** one, the one nearer the engine. The team uncouples that coach and couples the coach in front of it to the coach behind it.

**For each rake, print the codes of the coaches that are left, from the engine to the end. If no coach is left, print `empty`.**

Write a function `deleteMiddle(nxt, head)` that removes the middle coach **only by changing `next` links** and returns the coach next to the engine afterwards (`0` if none). Walk the rake **once** and use `O(1)` extra memory. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** The removed coach is at place `(n + 1) / 2` (integer division). For `n = 2` that is place 1: the coach next to the engine itself goes, and the answer starts at the second coach.
