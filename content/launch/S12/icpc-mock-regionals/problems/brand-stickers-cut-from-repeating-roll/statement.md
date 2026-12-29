**Count how many stickers are cut: non-overlapping copies of the word `t`, taken from the left, in the first `N` letters of the repeated word `s`.**

- A roll shows the word `s` again and again with no gap: `s s s ...`.
- Only the first `N` letters are looked at.
- You read them from the left. As soon as a complete copy of `t` appears among letters not yet used, it is cut out as one sticker.
- You then go on **from the letter right after the cut**, so two stickers never share a letter.

Write the function `countCuts(s, t, N)` (in Python and C: `count_cuts`) that returns the number.
