You get one match **margin** for each match: a win is positive, a loss is negative, and a **draw is 0**. Make two lists, the margins of the **wins** and of the **losses**, each in match order. **Draws go in neither list.**

**Print the win margins on line 1 and the loss margins on line 2.** If a list is empty, print the word `EMPTY` on its line.

Write two functions:

- `splitBySign(v, pos, neg)` gets the list `v` of margins and two empty lists. It adds each positive value to the end of `pos` and each negative value to the end of `neg`. A 0 goes in neither. The lists are passed so that the function changes the caller's lists (in C++, by reference).
- `lineOf(w)` returns the text of one output line: the values of `w` separated by single spaces, or `EMPTY` if `w` has no values.
