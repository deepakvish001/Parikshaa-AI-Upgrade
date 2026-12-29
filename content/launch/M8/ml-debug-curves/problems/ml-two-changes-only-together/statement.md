**Find the bug** in a search for the two changes that make a training run fail.

A release has $n$ changes, numbered 1 to $n$. **Exactly two** of them do not go together: a run fails when both are loaded and passes in every other case. Nobody knows which two.

`ask(changes)` takes a list of change numbers, loads exactly these, and returns `True` if the run fails and `False` if it passes. Two limits:

- One question may load at most `room` $= \lfloor n / 2 \rfloor + 1$ different changes. After a bigger one the program prints `Too many changes` and stops.
- One case allows at most $2 \cdot \lceil \log_2 n \rceil + 3$ questions. After one more the program prints `Too many questions` and stops.

Both limits can be kept for every $n$ and every pair.

**`find_pair(n, room, ask)` should** return the two numbers, in any order; the program prints the smaller one first. It may learn about the pair only through `ask`.

**What people see.** The tool never breaks a limit and always names two changes. When the two bad numbers are close together it is often right. In many other releases it names two innocent neighbours: load only those two, and the run passes.

**Find what is wrong and repair `find_pair`.**
