Sharma Sir runs a small coaching centre near the bus stand. The timer on his classroom wall counts only **minutes**: after a long class it shows `65`, and the students cannot tell at a glance how long that is.

Sharma Sir wants every reading shown like a clock: **hours, a colon, then minutes**.

- The hours part is the number of full hours, printed **with no extra zero** in front, for example `0`, `7` or `16666`.
- The minutes part is what is left over, printed with **exactly 2 digits**, from `00` to `59`.

So `65` is `1:05`, `0` is `0:00`, and `600` is `10:00`.

You get `t` readings. **Print each reading in the form H:MM, one line per reading.**

Write a void function `printTime(m)`. It prints the line for one reading and returns nothing. The main part of the program reads the input and calls `printTime` once for every reading.
