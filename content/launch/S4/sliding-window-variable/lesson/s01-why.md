In the last chapter, every window had the same size k. Many questions give no size. They give a **rule** instead, and ask for the longest or the shortest stretch that keeps it:

- The longest run of letters with no letter twice.
- The shortest run of days whose total reaches a goal.
- How many stretches have at most k "bad" items, or exactly k.
- The shortest piece of a text that holds every letter of a word.

The slow way tries every start and every end: about n^2 / 2 stretches, so O(n^2) or worse. For n = 2·10^5, that is 2·10^10 stretches. Far too slow.

The **variable sliding window** keeps 2 pointers, `l` and `r`. The window is `a[l .. r]`. The right end `r` moves forward 1 step at a time. The left end `l` also only moves forward. When the window breaks the rule, `l` moves up until the rule holds again. So the window **grows** on the right and **shrinks** on the left, and its size keeps changing.

Each pointer moves at most n times. So the whole scan is O(n), even with a `while` loop inside the `for` loop.

> **Note:** The window works when the rule is **monotone**: if a stretch keeps the rule, every smaller stretch inside it keeps it too. Sums of positive numbers, counts and "no repeats" behave like this. Sums with negative numbers do not.
