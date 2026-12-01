For the school fest in Bhopal, Ishita is making a banner out of letter cards. The banner word is `s`. She wants to hang the word in **pieces**, one piece on each pole, and every piece must be a **mirror piece**: it reads the same from left to right and from right to left. `noon`, `aba`, `cc` and every single letter are mirror pieces; `ab` and `abca` are not.

The pieces must use every letter once, in order: put them back together and you get `s` again.

**Print every way to cut `s` into mirror pieces.**

Print the ways in this order. Compare two ways piece by piece from the left. At the first piece where they differ, the way with the **shorter** piece comes first. For example, for `aab` the way `a a b` comes before `aa b`, because their first pieces are `a` and `aa`.

There is always at least one way: cut after every letter.

Write a function `cutWays(s)` (in Python and C: `cut_ways`) that returns the ways, each as its pieces joined by single spaces. The word has at most 12 letters.
