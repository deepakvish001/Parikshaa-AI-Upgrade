Nani loves puzzles. She thinks of a whole number from `1` to `n`. You may read a list of numbers to her and ask: "Is your number on this list?"

She answers yes or no, with one trick:

- A **yes is always true**.
- **At most once in the whole game** she may say no although her number is on the list. She does not tell you when, and she may also never do it. Every other no is true.

**Find her number with at most `q` questions.** Here `q` is the smallest limit that is always enough if you ask in the best way.

Nani need not fix her number at the start. But at every moment there must be a number that fits all her answers under the two rules above. You are right only if your number is the **only** one that fits all answers you heard.

Write the function `findNumber(n, q)` (in Python and C: `find_number`) that returns the number. Inside it call `ask(list)`, which is in the starter:

- The list holds different numbers from `1` to `n`, in any order. It may be empty. The call returns true for yes and false for no. In C, call `ask(list, size)`.
- If you call it more than `q` times, the program prints `Too many questions` and stops, and the answer is wrong.

The input holds what Nani needs. Your function must not read it.
