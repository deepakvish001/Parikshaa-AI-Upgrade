When a loop gives a wrong answer, follow these steps in order:

1. **Find the smallest failing input.** Try n = 0, 1, 2 by hand and with the program.
2. **Trace it** on paper and write the expected value of each variable after each round.
3. **Print the real values** inside the loop with a debug line to the error stream (`cerr` in C++, `System.err` in Java; Example 3). The judge reads only the normal output, but the Studio shows both.
4. **Compare the two tables.** The first row that differs points at the bug: a wrong start, a wrong condition, or a wrong order of lines in the body.
5. **Change one thing**, run again, and **delete the debug line** before submitting.

Typical fixes: `<` ↔ `<=`, start at 0 ↔ 1, move the update after the use (or before), reset a variable outside the loop instead of inside.
