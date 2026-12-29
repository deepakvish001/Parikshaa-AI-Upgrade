Move at most one caller so that the line switches language as few times as possible.

- The callers stand in a line. Each speaks Hindi (`H`) or English (`E`), and they are answered from left to right.
- A **switch** happens every time two neighbours speak different languages.
- You may take **at most one** caller out and put that caller back anywhere: the front, the end, or between any two others. The others keep their order.

**Find the smallest possible number of switches.**

Write the function `fewestSwitches(s)` (in Python and C: `fewest_switches`) that returns that number.
