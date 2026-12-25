A bicycle shop has a printed roll. It shows the word `s` again and again with no gap: `s s s ...`. The shop looks at only the first `N` letters of the roll.

A worker reads these letters from the left. As soon as a complete copy of the word `t` appears among letters not yet used, she cuts it out as one sticker. She then goes on **from the letter right after the cut**, so two stickers never share a letter.

**How many stickers does she cut?**

Write the function `countCuts(s, t, N)` (in Python and C: `count_cuts`) that returns the number.
