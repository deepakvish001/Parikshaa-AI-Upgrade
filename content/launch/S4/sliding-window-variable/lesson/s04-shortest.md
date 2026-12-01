For "the shortest good stretch", the logic flips. A good window may hold a smaller good one. So you shrink **while the rule holds**, and record the answer **inside** the `while`, before each removal:

```text
for r = 0 to n - 1:
    add a[r]
    while the window is good:
        best = min(best, r - l + 1)
        remove a[l], l = l + 1
```

Ananya cycles in Pune and logs her km each day: `12 5 20 3 8 25 6 10 4 18`. What is the shortest run of days in a row with at least S km?

**Worked example 2** tries 3 goals. For S = 40, the answer is 3 days, days 6 to 8: 25 + 6 + 10 = 41. For S = 50, it is 4 days, days 3 to 6: 20 + 3 + 8 + 25 = 56. For S = 200, no run is enough, since all 10 days add up to only 111. The program prints 0, because `best` kept its start value, `INT_MAX`.

Start `best` above any real answer, such as `INT_MAX` or n + 1, and turn it into "none" or 0 at the end. Starting at 0 is a bug: `min(0, len)` is always 0.

> **Note:** "Longest" shrinks while the window is bad and checks after the `while`. "Shortest" shrinks while it is good and checks inside. Mixing them up is the most common bug here.
