A temple uses a small model to foretell how long the queue at the gate will be. The new release has $n$ changes, numbered 1 to $n$: a new clean-up step, another rate, a newer library and so on. With all of them the training run fails. Each change was also tried alone, and every one of those runs was fine.

The team knows the reason by now: **exactly two** of the changes do not go together. A run fails when both of them are loaded and passes in every other case, whatever else is loaded. Nobody knows which two.

A question is one training run. `ask(changes)` takes a list of change numbers, loads exactly these, and returns `True` when the run fails and `False` when it passes. Two rules hold:

- The test machine is small. One question may load at most `room` $= \lfloor n / 2 \rfloor + 1$ different changes. After a bigger question the program prints `Too many changes` and stops.
- Runs cost money. One case allows at most $2 \cdot \lceil \log_2 n \rceil + 3$ questions. After one more the program prints `Too many questions` and stops.

Both limits can be kept for every $n$ and every pair.

**`find_pair(n, room, ask)` should** return the two numbers, in any order; the program prints the smaller one first. It may learn about the pair only through `ask`.

**What people see.** The tool never breaks a rule and always names two changes. When the two bad changes have numbers close to each other, it is often right. For many other releases it names two innocent neighbours: load only those two, and the run passes.

The program runs. **Find what is wrong and repair `find_pair`.**
