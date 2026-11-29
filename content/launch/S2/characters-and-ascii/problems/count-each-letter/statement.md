Anand runs a small sign board shop in Madurai. He makes boards from cut-out plastic letters, and he keeps them in **26 drawers**, one drawer for each letter from `a` to `z`.

When a customer orders a board, Anand first needs a pick list: **how many pieces of each letter** to take out. For the word `dussehra` he takes 2 pieces of `s` and 1 piece of each other letter.

You get one word `s` of lowercase letters. **For every letter that appears in it, print the letter and how many times it appears.** Print the lines in **alphabet order**, `a` first and `z` last, because that is the order of the drawers. A letter that does not appear in the word gets no line.

Write the function `countLetters(s)`. It returns an array of 26 counts: box 0 for `a`, box 1 for `b`, and so on up to box 25 for `z`. The program around it reads the word and prints one line for every box whose count is above 0.
