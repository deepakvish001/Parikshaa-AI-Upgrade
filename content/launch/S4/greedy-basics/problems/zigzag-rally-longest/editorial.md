## Problem

**Given the heights `h[1..n]` of the checkpoints on a road, choose the most checkpoints, keeping their order, so that the steps between chosen checkpoints go strictly up and strictly down in turn. Print how many you can choose.**

```
Input:
8
3 8 8 5 2 6 9 4

Output:
5
```

Choose the heights `3, 8, 2, 9, 4`. The steps are `3 → 8` up, `8 → 2` down, `2 → 9` up and `9 → 4` down: they go up and down in turn. There is no way to choose 6 checkpoints, so the answer is 5.

## Understand The Problem

Let's not jump to code. The statement is short, but almost every word in it changes the answer, so let's take it apart first.

- **We choose, we do not cut.** The chosen checkpoints do not have to be next to each other on the road. We may skip any of them. Only their **order** must stay the order of the road. In the language of arrays, we choose a **subsequence**, not a subarray.
- **A step is between 2 chosen checkpoints that come one after the other.** It goes **up** if the second one is strictly higher, and **down** if it is strictly lower.
- **The steps alternate.** Up, down, up, down, ... or down, up, down, up, .... The first step may go either way; after that the direction must flip at every step.
- **Equal heights cannot be neighbours in the choice.** A step from 8 metres to 8 metres is neither up nor down, so it breaks the pattern. Equal heights can still both be chosen if something lower or higher sits between them in the choice: `5, 8, 5` is fine.
- **1 checkpoint alone counts.** It has no step at all, so nothing can break. The answer is always at least 1.
- **We print only the number,** not the checkpoints. That matters: several different choices can have the best length, and we do not have to pick one.

> **Note:** In an interview, the first questions for a problem like this are "can I skip elements?" and "what happens with equal values?". A subarray problem and a subsequence problem with the same words have completely different solutions, and the rule for equal values decides half the edge cases.

The shape of the solution, before we know it:

```
read n and h[1..n] -> walk the road once -> print 1 number
```

We do not yet know what the walk does, but we already know the input, the output and the kind of work.

### Questions about the input

- How many checkpoints? **From 1 to 2 · 10^5.** So `n = 1` is possible, and an O(n^2) idea is too slow at the top end.
- How high is a checkpoint? **From 0 to 9000 metres.** Heights are whole numbers, and 0 is allowed.
- Can 2 checkpoints have the same height? **Yes,** also next to each other on the road. Whole flat stretches are possible.
- Can every checkpoint have the same height? **Yes.** Then the answer is 1.
- Is the input sorted? **No.** But it may be, by chance, and a sorted road is a useful test: it only climbs.

### Questions about the output

- What is printed? **1 integer, the length of the best choice.**
- What is the smallest answer? **1,** when all heights are equal (or `n = 1`).
- What is the largest answer? **`n`,** when the road itself already goes up and down at every step, like `0 9000 0 9000 ...`.
- Can it overflow? **No.** The answer is at most `2 · 10^5`, so a plain `int` is fine. The heights are small too.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's look at a few roads and answer them by hand.

**Example 1:** `3 8 8 5 2 6 9 4` → `5`.

**Why this example?** It has a flat step (`8 8`), a descent of 2 steps (`8 5 2`), a climb of 2 steps (`2 6 9`) and a final step down. Every kind of piece the road can have appears once, and it is still short enough to keep in your head.

**Example 2:** `4 4 4 4 4` → `1`.

**Why this example?** It is the case with no step at all. Any 2 chosen checkpoints are at the same height, so the best choice is a single checkpoint. A solution that starts its count at 2 "for the first step" fails here.

**Example 3:** `1 5 7 6 6 9` → `4`.

**Why this example?** It is built to break the most natural greedy idea, as we will see in a moment. The climb `1 5 7` has 2 possible tops, 5 and 7, and only one of them is a good stop.

**Example 4:** `1 3 3 1` → `3`.

**Why this example?** The top of the hill is flat: 2 checkpoints at 3 metres. Neither of them is higher than both of its next-door neighbours, yet the road clearly turns there. Choose `1, 3, 1`.

Let's start from index 0 and do Example 1 by hand, the slow way, so that we see what a good choice looks like.

- Start with `3`. Any choice can start with the first checkpoint, because if a choice starts later we can always try to add `3` in front; let's see if that works.
- Next, `8` is higher than `3`: the first step goes up. Choice so far: `3, 8`.
- `8` again: equal, so it cannot follow `8`. Skip it.
- `5` is lower than `8`: a step down. Choice: `3, 8, 5`.
- `2` is lower than `5`: down again. But we need an **up** step now. Should we skip `2`? Wait. If we had chosen `2` instead of `5`, the choice `3, 8, 2` would also be valid, and its last stop is **lower**. A lower bottom is easier to climb out of. So we **replace** `5` by `2`. Choice: `3, 8, 2`.
- `6` is higher than `2`: a step up. Choice: `3, 8, 2, 6`.
- `9` is higher than `6`: up again. Same trick: replace `6` by `9`, a higher top. Choice: `3, 8, 2, 9`.
- `4` is lower than `9`: a step down. Choice: `3, 8, 2, 9, 4`. Length 5.

Observations:

- **Only the turns matter.** Draw the heights as a line graph. The good stops are the places where the road changes direction: the top of each climb and the bottom of each descent, plus the very first and the very last checkpoint.
- **Flat steps do nothing.** `8 8` behaves exactly like a single `8`. We can skip a checkpoint that equals the one before it and nothing changes.
- **Inside a climb, the highest point is the best stop.** When the road keeps going up, the last stop should slide up with it. The same holds for the lowest point of a descent.
- **At least O(n).** Every height can change the answer (a single changed height can create or remove a turn), so we must read all of them.

### A tempting greedy and its counter-example

The lesson said: before you trust a greedy, try to break it. So let's write down the greedy that most people try first and test it.

**Tempting greedy:** "Walk the road. Keep the last **chosen** height and the direction we need next. Take a checkpoint the first moment it goes in the needed direction from the last chosen one; skip everything else." It sounds reasonable: take a good stop as soon as you see one, and never look back.

Run it on Example 3, `1 5 7 6 6 9`:

- Take `1`. Any direction is fine for the first step.
- `5 > 1`: up. Take `5`. Now we need a step **down** from 5.
- `7`: not lower than 5. Skip.
- `6`: not lower than 5. Skip.
- `6`: not lower than 5. Skip.
- `9`: not lower than 5. Skip.

It prints `2`. **But this gives the wrong answer!** The choice `1, 7, 6, 9` has 4 stops: up, down, up. The greedy grabbed `5` as the top of the first climb, and from 5 there is no way down, because every later checkpoint is higher than 5. Taking 7 instead, the true top of the climb, leaves room for the step down to 6.

**Lesson: a greedy is not "take the first thing that fits". The choice it commits to must be the one that leaves the most room for the future. Here that means: when the road keeps climbing, move the last stop up with it.**

There is a second, quieter mistake that people make once they know "count the turns".

**Second wrong idea:** "A turn is a checkpoint that is higher than both next-door checkpoints, or lower than both. Count them and add 2 for the ends." On Example 4, `1 3 3 1`, the first `3` has neighbours `1` and `3`: it is not higher than both. The second `3` has neighbours `3` and `1`: not higher than both either. So this counts 0 turns and prints `0 + 2 = 2`. **But this gives the wrong answer!** The answer is 3: `1, 3, 1`. **Lesson: a flat stretch hides a turn from a next-door test. Compare directions of steps, skipping flat steps, not heights of neighbours.** And the same idea also needs a special case for an all-flat road, where "add 2 for the ends" is wrong.

### Brute force

The safe way is a table. For every checkpoint `i`, let

- `up[i]` = the length of the longest valid choice that **ends at `i`** with a step **up** into `i`,
- `down[i]` = the same, but ending with a step **down** into `i`.

A single checkpoint is a choice of length 1, so both start at 1. Then for every earlier checkpoint `j < i`:

- if `h[j] < h[i]`, the step `j → i` goes up, so `up[i] = max(up[i], down[j] + 1)`: before an up step we need a choice that ended going down (or a single checkpoint);
- if `h[j] > h[i]`, the step goes down, so `down[i] = max(down[i], up[j] + 1)`;
- if `h[j] == h[i]`, nothing: that step is not allowed.

The answer is the largest value in both tables.

```
for i = 0 .. n-1:
    up[i] = down[i] = 1
    for j = 0 .. i-1:
        if h[j] < h[i]: up[i] = max(up[i], down[j] + 1)
        if h[j] > h[i]: down[i] = max(down[i], up[j] + 1)
answer = max over all up[i], down[i]
```

It is clearly correct: it tries every possible previous stop for every stop, so it misses nothing. It does not need any cleverness about turns, which makes it a good checker for the fast solution.

How slow is it? The inner loop runs `0 + 1 + ... + (n - 1) = n(n - 1) / 2` times. For `n = 2 · 10^5` that is about `2 · 10^10` comparisons. Even at 10^9 simple steps a second, that is 20 seconds against a 1 second limit, and our C++ version of it does not finish in 15 seconds on the large tests. It is fine for a few thousand checkpoints.

Where is the waste? For every `i`, the table looks back at **all** earlier checkpoints, but the hand run showed that only 1 number matters: the height of the last stop, which we keep at the most extreme point of the current climb or descent.

### Optimal

Here is the greedy in words.

1. Start with 1 stop: the first checkpoint.
2. Walk the road from the second checkpoint. Skip any checkpoint whose height equals the one before it: a flat step.
3. Otherwise the step from the previous checkpoint goes up or down. Call its direction `s` (`1` for up, `-1` for down), and keep `last`, the direction of the last step that was not flat (`0` before there is one).
4. If `s != last`, the road has changed direction (or is moving for the first time): **add 1 stop** and set `last = s`.
5. If `s == last`, the road keeps going the same way: the number of stops stays the same, and the last stop **slides** to this checkpoint, which is more extreme.

At the end, the count is the answer. Notice that we never need the stop heights to decide anything: the direction of each step on the road is enough. The "slide" in step 5 only changes which checkpoint we would print if we had to print them.

Let's run it on Example 1, `3 8 8 5 2 6 9 4`:

| step | from → to | direction | changed? | count |
|---|---|---|---|---|
| 1 | 3 → 8 | up | yes (first) | 2 |
| 2 | 8 → 8 | flat | skip | 2 |
| 3 | 8 → 5 | down | yes | 3 |
| 4 | 5 → 2 | down | no, slide to 2 | 3 |
| 5 | 2 → 6 | up | yes | 4 |
| 6 | 6 → 9 | up | no, slide to 9 | 4 |
| 7 | 9 → 4 | down | yes | 5 |

The answer is 5, as the hand run found. On Example 3, `1 5 7 6 6 9`: up (count 2), up (slide), down (count 3), flat, up (count 4). The answer is 4, and the stops are `1, 7, 6, 9`. On Example 2 every step is flat, so the count stays 1. On Example 4, `1 3 3 1`: up (2), flat, down (3). The flat top causes no trouble, because we compare steps, not neighbours.

Another way to say the same thing: remove the flat steps, cut the road into **runs**, where a run is a longest stretch that only climbs or only descends. If there are `m` runs, the answer is `m + 1`. If there are no runs at all (an all-flat road), the answer is 1. Example 1 has 4 runs (`3 8`, `8 5 2`, `2 6 9`, `9 4`), so the answer is 5.

**Why is the greedy right? Part 1: the exchange argument.** Take any best choice and look at one of its stops, say a stop `x` that sits in the middle of a climb of the road, and suppose the choice goes up into `x` and then down out of it. Let `T` be the top of that climb, which comes later on the road than `x` and is higher. Exchange `x` for `T`:

- The step into the stop still goes up: the stop before `x` was lower than `x`, and `x < T`, so it is lower than `T` too. And it is still earlier on the road than `T`.
- The step out of the stop still goes down: the next stop `y` was lower than `x`. Since `x < T`, `y` is lower than `T` as well. Is `y` still later on the road than `T`? Between `x` and `T` the road only climbs, so every checkpoint there is higher than `x`, while `y` is lower than `x`. So `y` is not in that stretch: it comes after `T`.
- No other step changes, and the length stays the same.

So the new choice is valid and just as long. The same exchange works in the mirror case: a stop where the choice goes down and then up moves to the lowest point of the descent around it. Repeat it, and **every best choice can be turned into one whose inner stops are turning points of the road**, the same kind of stops the greedy takes. This is why "slide the last stop to the more extreme height" is safe: it never makes the choice worse, and it is the move the tempting greedy forgot. Part 2 shows that no choice can use more stops than the greedy has.

**Why is the greedy right? Part 2: no choice can beat `m + 1`.** The exchange shows the greedy is as good as a best choice of a nice shape. Let's also check directly that no choice at all can be longer, with a short counting argument.

Take any valid choice with `k` stops. It has `k - 1` steps, alternating in direction. Look at one step of the choice, from stop `p` to stop `q`, going up. Somewhere on the road between `p` and `q` there must be at least 1 road step that goes up, because the road starts lower and ends higher. Mark one such road step. Do the same for every step of the choice: each one gets a marked road step in its own direction, inside its own stretch of road. The marked road steps are in road order, and 2 marked steps one after the other have **different** directions. A run of the road has only 1 direction, so 2 marked steps one after the other cannot be in the same run, and because runs follow each other along the road, the run of each marked step comes strictly after the run of the one before. So the `k - 1` marked steps sit in `k - 1` different runs. There are only `m` runs, so `k - 1 ≤ m`, which means `k ≤ m + 1`.

The greedy reaches exactly `m + 1`: the first checkpoint plus the last checkpoint of each run. The last checkpoint of a climb is higher than everything before it in that climb, and the last checkpoint of the next descent is lower than that top, and so on, so this choice really alternates. **The greedy is a choice of length `m + 1`, and nothing is longer: it is optimal.**

**A "stays ahead" view.** You can also see it as a race. After reading any prefix of the road, the greedy has the largest possible count for that prefix, and among all choices of that count it holds the most extreme last stop in its direction: the highest after a climb, the lowest after a descent. A choice with the same count and a less extreme last stop can never do better on the rest of the road, because every step that is open to it is open to the greedy too. So the greedy is never behind, at any point of the road.

> **Note:** Notice the shape of the proof. The exchange argument answers "is the greedy's move safe?" (yes: swapping it in never hurts). The counting argument answers "could something smarter win?" (no: there is an upper bound, and the greedy meets it). Many greedy proofs need both halves, or 1 of them made strong enough to cover the other.

**Complexity boxes.** The brute force is O(n^2). What would the better boxes mean here? O(n log n) would suggest sorting or a binary search, but sorting destroys the road order, which is the whole problem. O(n) means 1 pass with O(1) work per checkpoint, and that is what the turns give us: each checkpoint is compared once with the one before it. Since we must read every height, O(n) is the best possible.

## Writing The Solution

If the turn counting is clear, the code is a short loop. Sanity checks first:

- Does the count start at 1, so that `n = 1` and the all-flat road print 1?
- Is a flat step (`h[i] == h[i - 1]`) skipped before the direction is computed?
- Does the first non-flat step add 1? It does if `last` starts at 0, which differs from both 1 and -1.
- Is the comparison with the **previous checkpoint** of the road, `h[i - 1]`, and not with the last chosen stop? (With the sliding stop both give the same direction, but comparing with the road neighbour is simpler and harder to get wrong.)
- Is `last` updated only when the direction changes? (Updating it every time is harmless too, since it is the same value.)
- Is the input read fast? 2 · 10^5 numbers is not much, but slow input is a bad habit.

**C++.**

```cpp
int count = 1;   // the first checkpoint is always chosen
int last = 0;    // direction of the last chosen step: 1 up, -1 down, 0 none yet
for (int i = 1; i < n; i++) {
    if (h[i] == h[i - 1]) continue;   // a flat step is neither up nor down
    int s = h[i] > h[i - 1] ? 1 : -1;
    if (s != last) {
        count++;
        last = s;
    }
}
cout << count << "\n";
```

The heights fit easily in `int`, and so does the count. The reference code also keeps `end`, the height of the last stop, so that the dry run can show the stop sliding; it does not change the answer.

**Java.**

```java
int count = 1;   // the first checkpoint is always chosen
int last = 0;    // direction of the last chosen step: 1 up, -1 down, 0 none yet
for (int i = 1; i < n; i++) {
    if (h[i] == h[i - 1]) continue;   // a flat step is neither up nor down
    int s = h[i] > h[i - 1] ? 1 : -1;
    if (s != last) {
        count++;
        last = s;
    }
}
System.out.println(count);
```

The Java version is the same loop. It reads the heights with the small `In` class (a `BufferedReader` with a `StringTokenizer`), which is plenty fast for 2 · 10^5 numbers. A `Scanner` would also pass here, but it is slow enough to hurt on bigger inputs, so it is better not to get used to it.

**Test it against the brute force.** A stress test is worth writing for every greedy: make random roads with `n` up to 10 and heights in `0..3` (small heights give many flat steps and many turns), run the greedy and the up/down table on each, and stop at the first difference. The "keep the first pick" greedy fails within a few tries, and so does the next-door turn test, because small heights make flat tops common.

[[code-tabs]]

The C version does not even store the array: it keeps only the previous height and the last direction, so it uses O(1) memory. The JavaScript version reads all numbers at once and walks them the same way.

## Testing / Reflection

Let's run the code on Sample 1, `3 8 8 5 2 6 9 4`. We watch the direction of each step, the count, and the height of the last stop sliding along the road.

[[visual:ghat-rally-dry-run]]

The steps give: up (count 2), flat (skipped), down (count 3), down (the stop slides to 2), up (count 4), up (the stop slides to 9), down (count 5). The program prints 5.

**Time complexity:** O(n). Each checkpoint is compared once with the one before it, and each comparison is O(1). For `n = 2 · 10^5` that is about `2 · 10^5` steps, against `2 · 10^10` for the up/down table.

**Space complexity:** O(n) to store the heights in the C++, Java and Python versions, and O(1) extra. The C version shows that even the array is not needed.

Interesting observations:

- **A subsequence problem, solved without choosing anything.** We never decide which checkpoints to take; counting the changes of direction is enough. The choice exists (first checkpoint, turning points, last checkpoint), but only the proof needs it.
- **The safe greedy move keeps the most room for the future.** The top of a climb is the best stop because it makes the next step down as easy as possible. "Most room left" is the question to ask about any greedy choice.
- **Flat steps are invisible.** Deleting a checkpoint equal to its predecessor never changes the answer. Such a "compress first" step often makes a greedy easy to state.
- **The answer is 1 + the number of runs.** A formula like that, from a picture of the data, is often the real content of a greedy problem.
- **A DP and a greedy agree here.** The up/down table is the general tool (it is what S7 builds on); the greedy is what is left when you notice that only the extreme last stop matters.

How we tested it:

- The up/down table checked every small test, including many roads with heights in `0..2`, where flat steps and turns are everywhere.
- Long climbs and descents in small steps catch the "take the first pick and never replace it" greedy.
- Flat tops and flat bottoms catch the next-door turn test.
- An all-flat road (also of 2 · 10^5 checkpoints) catches a count that starts at 2.
- A perfect zigzag of 2000 and of 2 · 10^5 checkpoints has the largest answer, `n`.
- 2 · 10^5 random checkpoints make the O(n^2) table run far past the time limit.

Common mistakes:

- Committing to the first stop of a climb instead of letting it slide to the top.
- Testing turns with `h[i - 1] < h[i] > h[i + 1]`, which misses flat tops and flat bottoms.
- Starting the count at 2, so that an all-flat road prints 2.
- Treating a flat step as a change of direction, or resetting `last` to 0 on a flat step, which counts the same climb twice: `1 2 2 3` would print 3 instead of 2.
- Reading the problem as a subarray (contiguous) problem.

Related problems in this chapter: `stepping-stones-reach-end` (another 1-pass greedy that keeps a single best value, the farthest reach), `most-balanced-slices` (a greedy cut proved with "stays ahead") and `fewest-hops-to-shore` (a greedy by layers where the brute force is also O(n^2)).

Interview follow-ups:

- **Print the stops too.** Keep `end` as in the reference: on a change of direction, push the new stop; on the same direction, overwrite the last pushed stop. Add a tie rule if a unique list is wanted, for example "on a flat top, use the first checkpoint of the plateau".
- **What if equal neighbours were allowed in the choice?** Then the problem is no longer about strict turns, and you need to define what "up and down in turn" means for a flat step. With "flat counts as neither", it is the same problem.
- **How many different best choices are there?** That is a counting question. Counting needs a DP like the up/down table, with counts instead of lengths; a greedy alone cannot count.
- **The road is a loop.** Then the last checkpoint is followed by the first. Count the runs around the circle; with no flat-only loop, the number of runs is even, and the answer is that number of runs.
- **Answer many questions "best choice on checkpoints `l..r`".** A turn inside `l..r` is a fixed property of the road, so precompute a prefix count of turning points, and add the 2 ends. Mind the flat stretches that cross `l` or `r`.

**Revision card:** skip flat steps; count each change of direction; answer = 1 + number of runs; O(n); safe by exchange (a climb's top replaces any stop inside the climb); traps: first pick of a climb, flat tops, all flat = 1.

**Before you trust a greedy, try to break it with a tiny example; when it breaks, ask which choice would have left the most room for the future, and make the greedy keep that one.**
