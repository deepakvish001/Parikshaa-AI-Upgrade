A runtime error happens while the program runs. At this stage the one you will meet is **division by zero**. Dividing a whole number by `0` has no answer, so the program cannot go on.

What you see depends on the language:

- **C++** stops with a message like `Floating point exception`. (It says "floating point" even for whole numbers; just read it as "divided by zero".) No line number is given, so you look for every `/` in your code.
- **Java** throws an exception and tells you the line (next section).

The fix is never "hide the error". The fix is to find **which value was zero and why**. Often you divided by the wrong variable, or read the input in the wrong order, so a different number landed in the variable you divide by.
