The classic greedy problem is **activity selection**. A college in Nagpur has 1 seminar hall and 8 booking requests, each with a start and an end time. 2 talks clash if they overlap; a talk that ends at 7 and one that starts at 7 do **not** clash. **What is the largest number of talks the hall can hold?**

There are 4 natural rules to try, each "best right now" in its own way:

| rule | the idea behind it |
|---|---|
| earliest start first | do not leave the hall empty at the start |
| shortest first | a short talk blocks little time |
| fewest clashes first | a talk that clashes with few others costs few others |
| **earliest finish first** | free the hall as soon as possible |

Only the last one is always right. The section on counter-examples breaks the other 3, each with a tiny input.

**The algorithm.** Sort the talks by end time. Keep `lastEnd`, the end of the last talk taken, which starts below every time (we use -1). Go through the talks in order: if a talk starts at or after `lastEnd`, take it and set `lastEnd` to its end; else skip it. That is all.

```text
sort talks by end
lastEnd = -1, taken = 0
for each talk (s, e) in that order:
    if s >= lastEnd: take it; lastEnd = e; taken++
```

On the 8 requests `[4,7] [1,3] [6,8] [10,13] [2,5] [8,10] [3,9] [7,11]`, the sorted order is `[1,3] [2,5] [4,7] [6,8] [3,9] [8,10] [7,11] [10,13]`. The loop takes `[1,3]`, skips `[2,5]`, takes `[4,7]`, skips `[6,8]` and `[3,9]`, takes `[8,10]`, skips `[7,11]` and takes `[10,13]`, because 10 >= 10: touching is allowed. The answer is 4. The dry-run section plays this run frame by frame.

**Why only `lastEnd`?** Every talk taken so far ends at or before `lastEnd`, because ends come in sorted order. So a new talk clashes with a taken one exactly when it starts before `lastEnd`. 1 comparison replaces a check against the whole list.

**Cost.** The sort is O(n log n) and the loop is O(n). Memory is O(1) beyond the list, or O(n) if you also keep the chosen talks.

**The touching rule is part of the problem.** If the problem says a talk ending at t clashes with one starting at t, the test becomes `s > lastEnd`. Read this line of the statement twice; it is the most common wrong answer in this problem.
