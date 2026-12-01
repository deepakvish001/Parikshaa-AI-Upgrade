## Problem

**Two sorted lists of arrival minutes share one platform. Trains go in arrival order, main line first on a tie, and each keeps the platform for `a` or `b` minutes. Print how many trains wait and the total waiting time.**

```text
Input      Output
3 2 3 2    4 11
1 4 9
2 4
```

The order is main 1, branch 2, main 4, branch 4, main 9. They move in at 1, 4, 6, 9 and 11. The waits are 0, 2, 2, 5 and 2: four trains wait, 11 minutes in all.

## Understand The Problem

Let's not jump to code. This is a revision problem, so first let's ask which tools it needs. Two lists, **each already sorted**, have to become **one order**. That is the **merge step** of merge sort. Then we walk that order once and **count** as we go. So the plan has two parts: merge, then simulate.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide everything: "who goes first on a tie?", "does a train that arrives exactly when the platform frees up count as waiting?" and "how big can the total get?"

Let's break the statement into its **key parts**:

- There is **one platform**. Only one train uses it at a time.
- Trains go **in arrival order**, first come, first served.
- On the **same minute**, the **main line goes first**. Inside one line, the list order stays.
- A main-line train needs **`a` minutes**, a branch-line train **`b` minutes**. They can differ.
- A train **waits** when it arrives before the platform is free. Arriving **exactly** at the free minute is **not** waiting.
- We print **two numbers**: how many trains waited, and the sum of the waits.

Before any logic, let's write the shape of the function we will fill in:

```cpp
pair<long long, long long> platformWaits(mainTimes, branchTimes, a, b) {
    // i points into mainTimes, j into branchTimes
    // while a train is left: take the earlier front train (main on a tie)
    //     it moves in at max(arrival, freeAt); count its wait
    //     the platform is busy until moveIn + its time
    // return {waited, total}
}
```

We don't know every line yet. But we know the function walks both lists once and keeps three running numbers: when the platform is free, how many waited, and the total.

### Questions about the input

- Can a list be empty? **Yes.** `n = 0` or `m = 0` is allowed, but not both.
- Are the lists sorted? **Yes**, earliest first. Equal minutes inside one list are allowed.
- Can `a` and `b` differ? **Yes.** That is why the tie rule matters.
- How many trains? **Up to `5 · 10^4` per line**, so up to `10^5` in all.
- How big are the minutes? **Up to `10^6`.** Platform times are **up to `10^4`**.

### Questions about the output

- How big is the count? **At most `10^5`.**
- How big is the total? If all `10^5` trains arrive in the same minute and each needs `10^4` minutes, the `k`-th train waits about `k · 10^4`. The sum is about `10^4 · (10^5)^2 / 2 = 5 · 10^13`. That needs **64 bits**.

> **Note:** Each single wait fits in an `int`: at most about `10^9`. It is the **sum** of many waits that does not. Always ask how big the totals get, not only the items.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 3, b = 2, main 1 4 9, branch 2 4   ->  4 11
```

**Why this example?** It is the first sample, and it has a tie: a main-line and a branch-line train both at minute 4. The main train goes first and waits 2; the branch train waits 5. If the branch train went first, it would wait 2 and the main train 4: the total would be 10, not 11. So the tie rule changes the answer.

```text
a = 5, b = 1, main 10 10, branch 3 4 10 12   ->  3 24
```

**Why this example?** It is the second sample. The branch train at 3 holds the platform until 4, and the next branch train arrives **at** 4. It moves in at once and does **not** wait. Later three trains queue up behind the two main trains of minute 10.

```text
a = 2, b = 2, main (empty), branch 1 1 1   ->  2 6
```

**Why this example?** One list is empty. All three trains arrive together. The first moves in at 1, the second at 3 (waits 2), the third at 5 (waits 4). A merge that stops when **one** list runs out serves nobody here.

Some observations:

- The order of service is exactly the **merged order** of the two lists, with ties going to the main line. Nothing else decides it.
- A train moves in at **`max(arrival, freeAt)`**, where `freeAt` is when the platform frees up. Its wait is that minus its arrival.
- After a train moves in, the platform is busy until **`moveIn + its time`**.
- We never need to look back. Each train needs only `freeAt` from the train before it. So one pass is enough.

### Brute force

The most direct idea: put all trains into one list with a tag for the line, sort it, and simulate.

```python
trains = [(t, 0) for t in main_times] + [(t, 1) for t in branch_times]
trains.sort()
free = waited = total = 0
for arrive, line in trains:
    start = max(arrive, free)
    if start > arrive:
        waited += 1
        total += start - arrive
    free = start + (a if line == 0 else b)
```

The tag 0 for the main line makes the sort put the main train first on a tie, because Python compares tuples item by item. It is correct, and it is a good judge for testing. But it **throws away** what we were given: both lists are already sorted, and we sort them again in `O((n + m) log(n + m))` time with an extra list of tuples.

### Optimal

Let's **merge** instead of sorting. Keep one pointer `i` at the front of the main list and one pointer `j` at the front of the branch list. At each step the next train to arrive is one of the two front trains:

- If the branch list is used up (`j == m`), take the **main** train.
- Else if the main list is not used up and `mainTimes[i] <= branchTimes[j]`, take the **main** train. The `<=` is the tie rule: equal minutes go to the main line.
- Else take the **branch** train.

Then serve it:

- `start = max(arrive, freeAt)`, `wait = start − arrive`.
- If `wait > 0`: one more train waited, and add `wait` to the total.
- `freeAt = start + dur`, where `dur` is `a` or `b`.

```python
while i < n or j < m:
    if j == m or (i < n and main_times[i] <= branch_times[j]):
        arrive, dur = main_times[i], a
        i += 1
    else:
        arrive, dur = branch_times[j], b
        j += 1
    start = max(arrive, free)
    wait = start - arrive
    if wait > 0:
        waited += 1
        total += wait
    free = start + dur
```

Why is the merged order right? Both lists are sorted, so the earliest train still not served is always at the front of one of the two lists. Comparing the two fronts finds it. This is the same reason the merge step of merge sort works.

Notice the loop condition: `i < n or j < m`. It keeps going while **either** list has trains. The checks `j == m` and `i < n` inside make sure we never read past the end of a list. This one loop handles the leftovers too, so there is no separate "copy the rest" loop to forget.

Now let's hand run the first sample. `a = 3`, `b = 2`, main `1 4 9`, branch `2 4`. We write the pointers, the train we take, and the platform:

```text
i  j  take          arrive  start  wait  freeAt  waited  total
0  0  main (1<=2)   1       1      0     4       0       0
1  0  branch (4>2)  2       4      2     6       1       2
1  1  main (4<=4)   4       6      2     9       2       4
2  1  branch (9>4)  4       9      5     11      3       9
2  2  main (j==m)   9       11     2     14      4       11
```

The third row is the tie: `4 <= 4`, so the main train goes first. The last row is a leftover: the branch list is empty, so the main train is taken without a comparison. The answer is `4 11`.

And the second sample, `a = 5`, `b = 1`, main `10 10`, branch `3 4 10 12`:

```text
i  j  take            arrive  start  wait  freeAt  waited  total
0  0  branch (10>3)   3       3      0     4       0       0
0  1  branch (10>4)   4       4      0     5       0       0
0  2  main (10<=10)   10      10     0     15      0       0
1  2  main (10<=10)   10      15     5     20      1       5
2  2  branch (i==n)   10      20     10    21      2       15
2  3  branch (i==n)   12      21     9     22      3       24
```

Row 2 is the "exactly free" case: the platform is free at 4 and the train arrives at 4. `start = 4`, `wait = 0`, so it is not counted. The answer is `3 24`.

Two other plans come to mind, and both are worse. The first is to **simulate minute by minute**: at every minute, check who arrives and whether the platform is free. But the last train can move in near minute `10^6 + 10^5 · 10^4`, about `10^9`. A loop over a billion minutes is far too slow, and almost all those minutes are empty. Our loop jumps straight from one train to the next, so empty minutes cost nothing.

The second is to write the merge **recursively**, the way chapter 5 first showed it: "take the smaller front, then merge the rest". That is a fine way to think about it, and the leap of faith proves it right. But each train adds one frame, and with `10^5` trains that is `10^5` frames: too deep for Java's default stack and close to the limit in C++. The loop does the same work with no stack at all. **When a recursion makes only one call and does nothing after it returns, turn it into a loop.**

> **Note:** The merge looks at each train once and does `O(1)` work for it. So the whole answer costs `O(n + m)`, the time it takes just to read the input. You cannot do better than reading the input.

Now the wrong turns. There are four, and each one is a mistake learners really make.

**Wrong turn 1: the tie goes the wrong way.** Someone writes `mainTimes[i] < branchTimes[j]`. Then on a tie the branch train goes first. When `a == b`, nobody notices: the waits get swapped between trains, but the sum is the same. When `a != b`, the answer changes, as in the first sample: 10 instead of 11. **Lesson: the tie rule of a merge is one character, `<=` or `<`. Read which side wins, and test a tie with different platform times.**

**Wrong turn 2: the total in 32 bits.** Every wait fits in an `int`, so `int total` looks safe. But `10^5` trains in a rush hour add up to about `5 · 10^13`, and the `int` wraps around. **Lesson: the type of a sum is decided by the biggest sum, not by the biggest item.**

**Wrong turn 3: no leftovers.** The textbook merge has a loop `while (i < n && j < m)` and then two more loops that copy the rest. Someone writes the first loop and forgets the other two. Every train after one line runs out is never served, and its wait is lost. With an empty list, nobody is served at all. **Lesson: after a merge, ask "what if one list is empty?" and "what if one list runs out first?". One loop with `||` avoids the problem.**

**Wrong turn 4: "arrives when free" counted as waiting.** Someone counts a train as waiting when `arrive <= freeAt`. But a train that arrives exactly at `freeAt` moves in at once, with a wait of 0. The total stays right, because it adds 0, but the count is too big. The second sample catches it: it would print 4 instead of 3. **Lesson: count from the value you actually computed (`wait > 0`), not from a separate comparison that can disagree with it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the tie go to the **main line**? Yes, `mainTimes[i] <= branchTimes[j]`.
- Does the loop run while **either** list has trains? Yes, `i < n || j < m`.
- Are the pointers checked **before** reading? Yes, `j == m` and `i < n` come first.
- Is a wait counted only when it is **more than 0**? Yes.
- Is the total **64-bit**? Yes, `long long` / `long`.
- Do we sort anything? **No.** The lists are already sorted.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at which list each train comes from, and how `freeAt` pushes later trains back.

[[visual:junction-platform-dry-run]]

### What is the time complexity?

Each loop turn serves one train and moves one pointer, so there are exactly `n + m` turns of `O(1)` work. The time complexity is `O(n + m)`, about `10^5` steps. The sorting brute force is `O((n + m) log(n + m))`.

### What is the space complexity?

Besides the two input lists, we keep a handful of numbers: two pointers, `freeAt`, the count and the total. That is `O(1)` extra space. The brute force builds a third list, `O(n + m)`.

### Interesting observations

- The merge here never builds the merged list. It **uses** each train the moment it is chosen. Many merge problems are like this: you only need to visit the items in sorted order, not to store that order.
- When `a == b`, the tie rule does not change either answer. The set of move-in minutes is the same, only the trains in them swap. Our tests always tie with `a != b` too, so a wrong tie rule is caught.
- A train waits **exactly when** it arrives before `freeAt`. So the trains that wait are the ones that arrive during a busy stretch, and a busy stretch ends the first time a train arrives at or after `freeAt`.
- The answer depends only on the merged order and the two platform times. If you shift every minute by the same amount, both numbers stay the same. That is a quick sanity check for a hand run: move the sample to start at minute 0 and you must get `4 11` again.
- The same code works for `k` lines: compare the `k` front trains and take the earliest, with the lowest line number winning ties. For large `k` you would use a heap, which is the k-way merge.

### How to test it yourself

Use the sorting brute force as a judge and compare on many small random cases: up to 10 trains per line, minutes up to 20, so that ties and queues happen often. Make sure `a != b` in most of them, or the tie bug hides. Add cases with an empty list, and cases where trains arrive exactly at `freeAt`. For the 32-bit total, make a big case where all trains arrive in the same minute.

### Common mistakes

- `<` instead of `<=` in the merge, so the branch line wins ties.
- `int` for the total.
- A merge loop with `&&` and no leftover loops.
- Counting a train as waiting when it arrives exactly at `freeAt`.
- Sorting again, or reading past the end of an empty list.

### Edge cases our tests check

One train in all; an empty main line and an empty branch line; ties across the lines with `a != b`; ties inside one line; trains that arrive exactly when the platform frees up; long gaps where nobody waits (answer `0 0`); a rush where every train arrives in the same minute and the total passes `2^31`; and `5 · 10^4` trains on each line.

### Interview follow-ups

- "Print the minute each train moves in." Keep the same loop and write `start` for each train in the merged order.
- "There are two platforms." Then a train takes whichever platform frees up first. Keep both `freeAt` values and use the smaller one; for many platforms, keep them in a heap.
- "The lists are not sorted." Sort each list first, then merge. Or sort all trains together, which is the brute force.
- "Which train waited the longest?" Keep the biggest `wait` seen so far, and the line and place of its train. If two trains wait equally long, decide which one to report, and say it to the interviewer before you code.
- "Trains also leave late when the platform is shared with a goods train that comes at a fixed minute." Treat the goods train as a third sorted list with one item. The merge does not care where an item comes from, only when it arrives.

**Reflection: when two lists are already sorted, merge them with two pointers instead of sorting again, and decide the tie rule on purpose. Then let one pass carry the few running numbers you need, and size the totals for the biggest sum, not the biggest item.**
