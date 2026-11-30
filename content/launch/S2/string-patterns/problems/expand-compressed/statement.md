Before Raksha Bandhan, Sunita didi makes bead rakhis in her small shop near the bus stand. Each colour of bead has a letter: `r` for red, `g` for green, `b` for blue, and so on. To save paper, she writes the pattern of a rakhi as a **short code**: a letter, then the number of beads of that colour. `r3g2b1` means 3 red, then 2 green, then 1 blue bead: `rrrggb`.

A number can have **two digits**. `k12` means 12 beads of colour `k`, not 1 bead and then something called `2`.

You get `t` codes, one per line. **For each code, print the full bead string.**

Write the function `expandWord(s)`. It gets one code and returns the bead string. The program around it reads the codes and prints what your function returns.

Every number is from 1 to 99, so it has 1 or 2 digits, and it never starts with 0. The same letter can come in two pairs in a row: `z9z9` gives 18 letters `z`. The bead string of a code is never longer than 2000 letters.
