**Find a hidden whole number from `1` to `n` with at most `q` list questions, when one "no" may be a lie.** You read out a list and ask: "Is your number on this list?"

- A **yes is always true**.
- **At most once in the whole game** the answer is no although the number is on the list. You are not told when, and it may never happen. Every other no is true.

Here `q` is the smallest limit that is always enough if you ask in the best way.

The number need not be fixed at the start. But at every moment some number fits all answers under the two rules. You are right only if your number is the **only** one that fits all answers you heard.

Write `findNumber(n, q)` (in Python and C: `find_number`) that returns the number. Call `ask(list)` from the starter:

- The list holds different numbers from `1` to `n`, in any order, and may be empty. The call returns true for yes and false for no. In C, call `ask(list, size)`.
- After more than `q` calls the program prints `Too many questions`, stops, and the answer is wrong.

The input holds the judge's data. Your function must not read it.
