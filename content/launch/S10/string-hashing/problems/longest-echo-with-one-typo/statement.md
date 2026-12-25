A newspaper printed one long line of `n` letters. The editor wants to find the longest piece that was printed twice, one copy right after the other, where the two copies may differ by one typo.

An **echo** of half `L` is a block of `2L` neighbouring letters whose first `L` letters and last `L` letters differ in **at most one** position.

**Find the largest half `L` of an echo, and the smallest start of an echo with that half.** Starts are counted from 1.

Write the function `longestEcho(text)` (in Python and C: `longest_echo`) that returns `L` and the start.
