Hostel warden Sinha sir keeps his accounts in a plain text diary. Each line mixes words and amounts in rupees, like `paid 250 for milk and 40 for room b12`. At the end of the month he wants the **total of the amounts in each line**.

A word counts as a number **only if every character in it is a digit**. Words such as `b12`, `2nd` or `x9y` are codes and names, not amounts, so they add nothing, even though they have digits inside.

You get `t` lines. **For each line, print the sum of the numbers in it.** A line with no numbers has the sum `0`.

Write the function `lineTotal(line)`. It gets one whole line and returns the sum. The program around it reads the lines and prints what your function returns.

Each line has 1 to `10000` words, separated by **single spaces**, with no space at the start or the end. A word has only small letters and digits. A number has no leading zeros and is at most `10^12`, so the sum of a line can be up to `10^16`: keep it in a 64-bit `long long` / `long`.
