## Problem

**Player `i` has runs `r[i]` and fitness `f[i]`. Choose a squad of 1 to `k` players. Its strength is the sum of its runs times the smallest fitness in it. Print the largest strength.**

```text
Input      Output
1          110
6 3
10 5
2 9
8 7
4 8
7 3
12 2
```

The players with runs 10, 8 and 4 have fitness 5, 7 and 8. Their runs add up to 22, the least fit of them has 5, and `22 × 5 = 110`. No squad does better: for example the three biggest scorers, 12, 10 and 8, give `30 × 2 = 60`, because the 12-run player has fitness 2.

## Understand The Problem

Let's not jump to code. The strength mixes a **sum** with a **minimum**, and those two pull in opposite directions: more players raise the sum but can only lower the minimum. If we understand the problem with a system first, we make fewer mistakes later.

> **Note:** In an interview, when a score is "sum times minimum" or "sum minus maximum", ask yourself which part is easier to **fix** in advance. Fixing one part often turns the other into a simple "take the best few" question.

Let's break the statement into its **key parts**:

- A squad has **at least 1** and **at most `k`** players. Not exactly `k`.
- `strength = (sum of runs) × (smallest fitness)`.
- `k` can be **larger than `n`**; then every squad size up to `n` is allowed.
- We print only the **largest strength**, so ties between squads do not matter.
- `t` trials, each on its own.
- The strength can reach `10^5 · 10^6 · 10^6 = 10^17`: **64-bit**.

Before any logic, let's write the shape of the function we will fill in:

```python
def strongest_squad(runs, fit, k):
    # runs[i], fit[i]: the runs and the fitness of player i
    # k: the largest squad size
    # return: the largest (sum of runs) * (smallest fitness) over squads of 1..k players
    ...
```

We don't know the body yet. But we know it gets one trial and returns one number.

### Questions about the input

- How many players? **1 to `10^5`** in a trial, `10^5` over all trials.
- How big are runs and fitness? **1 to `10^6`.** Never zero, so a bigger squad never loses runs.
- Can players share a fitness? **Yes.**
- Can `k` be 1? **Yes**: then the answer is the best single player.

### Questions about a squad

- Does the order of players in a squad matter? **No.** A squad is a set.
- Can adding a player lower the strength? **Yes**, if his fitness is below the current minimum. If his fitness is **at least** the current minimum, adding him (when there is room) only helps, because runs are positive.
- Is the best squad always of size `k`? **No.** Sample 2 shows a single star beating a squad of three.

### Questions about the order of work

- Must we look at the players in input order? **No.** A squad is a set, so we may sort the players any way we like. The question is which order makes the work easy.
- Which order helps? We will find that going from the **fittest** player down makes "who may join" grow one player at a time, never shrink.
- Do trials share anything? **No.** Each trial starts with an empty heap, a zero sum and a zero best. Our files hold up to `10^4` trials, so a heap kept from the last trial gives wrong answers at once.
- Do we need to remember the squads? **No.** We print only the strength, so a running sum and a running best are enough.

### Questions about the output

- One number per trial, at least `max(r[i] · f[i])`, at most `10^17`.
- In C++ and Java, `long long` / `long` holds it. In JavaScript, numbers are exact only up to about `9 · 10^15`, so the product needs `BigInt`. The sum of runs alone, at most `10^11`, is still exact in a JavaScript number.

> **Note:** Questions are short but important; if one answer changes, the solution changes. If the squad had to have exactly `k` players, a different line of the code would change, and sample 2 would have another answer.

Now we understand the input and the output. Let's move towards a solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 1, players (3, 7) (5, 4)      ->  21
```

**Why this example?** With `k = 1` the answer is the best single player: `3 × 7 = 21` beats `5 × 4 = 20`. It is the easiest case and a good first test.

```text
k = 3, players (100, 10) (5, 1) (5, 1)  ->  1000
```

**Why this example?** A squad of **one** wins. All three together have 110 runs but fitness 1. A program that only scores full squads of `k` players gets 110 here.

```text
k = 2, players (100, 9) (1, 9) (1, 8) (1, 8) (90, 1) (95, 1)  ->  909
```

**Why this example?** It tests **which** runs we keep. The best squad is the 100-run player with one more player of fitness at least 9: `(100 + 1) × 9 = 909`. If our code throws out the best batter when the squad is full, it loses the 100.

```text
k = 3, players (9, 1) (8, 2) (7, 3) (6, 4) (5, 5)  ->  54
```

**Why this example?** The fitter players score fewer runs, so neither "most runs" nor "most fit" wins. Fitness 5 alone gives 25. With fitness 4 as the minimum, the players 6 and 5 give `11 × 4 = 44`. With fitness 3, the players 7, 6 and 5 give `18 × 3 = 54`. With fitness 2, the best three of 8, 7, 6 and 5 give `21 × 2 = 42`. The best is in the middle: a quick guess is easy to get wrong, which is why we want a method.

We will use the first sample for the hand run: it has six players, a full squad of `k = 3` that must change twice, and a best squad that is not the one with the most runs.

Some observations:

- In any squad, **one** player has the smallest fitness. Call him the **anchor**. The strength is `(sum of runs) × f[anchor]`.
- If we fix the anchor, every other member must have fitness **at least** `f[anchor]`. Among those players, we should pick the ones with the **most runs**, up to `k − 1` of them, because runs are positive.
- So the answer is: over every player as anchor, `f[anchor] × (r[anchor] + the k − 1 largest runs among players at least as fit)`.
- If we go through the players from the **fittest down**, the "players at least as fit" are exactly the players seen so far. That set only grows.

### Brute force

Let's start from index 0. Each squad is a subset of size 1 to `k`; there are up to `2^n` of them. Even 30 players give a billion squads. Too many.

The anchor idea gives a better brute force: for each player as anchor, collect the runs of everyone at least as fit, sort them from high to low, add the first `k` (the anchor is among them or a player with equal fitness and more runs takes his place, which is fine), and multiply by the anchor's fitness.

```python
best = 0
for r0, f0 in players:
    pool = sorted((r for r, f in players if f >= f0), reverse=True)
    best = max(best, sum(pool[:k]) * f0)
```

Wait: must the anchor be **in** the squad? If a player with equal fitness and more runs replaces him, the minimum is still `f0`, so the strength is the same. And if all chosen players are fitter, the real minimum is higher, so the true strength is even bigger, and that squad is counted again when its own least fit player is the anchor. So taking the top `k` of the pool is safe.

The truly naive way would list every squad. For the first sample that is the `C(6,1) + C(6,2) + C(6,3) = 6 + 15 + 20 = 41` squads of size 1 to 3; easy by hand, but for 100 players and `k = 50` the count has about 29 digits. The anchor table needs only one row per player.

Let's run it from index 0 on the first sample, `k = 3`:

```text
anchor (r, f)   pool (runs with fitness >= f, high to low)   top 3   sum   strength
(10, 5)         10 8 4 2                                    10 8 4   22   110
(2, 9)          2                                           2         2    18
(8, 7)          8 4 2                                       8 4 2    14    98
(4, 8)          4 2                                         4 2       6    48
(7, 3)          10 8 7 4 2                                  10 8 7   25    75
(12, 2)         12 10 8 7 4 2                               12 10 8  30    60
```

The largest is 110, the expected output. This is our `solutions/brute.py`. It costs `O(n^2 log n)`: for 80000 players, the inner loops alone are 6.4 billion steps. Even a C++ version that uses `nth_element` instead of a sort is `O(n^2)`, and it runs out of time on our anti tests.

Let's look at the **complexity boxes**:

- `O(n log n)`: sorting once, plus a heap with one push and at most one pop per player.
- `O(n)`: one pass with `O(1)` work. Not likely: "the `k` largest runs so far" changes as players arrive.
- `O(n^2)`: what we have.

> **Note:** Don't decide yet which observation will help; look at all of them. The last one, "the set at least as fit only grows", is what saves us: we never need to rebuild the pool, only to add to it.

### Optimal

Sort the players by fitness, **highest first**. Walk through them. When we reach player `i`, the pool of "players at least as fit" is everyone so far. We need the **sum of the `k` largest runs** in that pool, after every new player.

That is exactly **top-k** from the lesson: keep a **min-heap of size `k`** with the runs, and their sum.

- Push the new runs; add them to the sum.
- If the heap now has `k + 1` values, pop the **smallest** and subtract it. The smallest is the weakest batter, the one who no longer makes the top `k`.
- The heap now holds the `k` largest runs of the pool (or all of them, if the pool is smaller than `k`).
- Candidate strength: `sum × f[i]`. Keep the best.

**Wrong turn #1: only score when the heap is full.** It looks tidy to start scoring once we have `k` players. Run it on `k = 3`, players `(100, 10) (5, 1) (5, 1)`. The heap is full only at the last player, giving `110 × 1 = 110`. **But this is a wrong answer!** The star alone gives 1000. And with `n < k` the heap is never full, and the answer stays 0. The lesson for our toolbox: **"at most `k`" means every size from 1 to `k`; score after every player.**

**Wrong turn #2: a max-heap.** In C++, `priority_queue<long long>` is a max-heap, and it is easy to forget the `greater<>`. Then the pop removes the **largest** runs. Run it on `k = 2`, players `(100, 9) (1, 9) (1, 8) (1, 8) ...`: at the third player the heap holds 100, 1 and 1, and the pop removes the 100. **But this is a wrong answer!** The best batter just left the squad. The lesson: **to keep the largest values, the heap must put the smallest on top**, so the smallest is the one to leave.

Why does scoring with `f[i]` work, even when the heap might not contain player `i`? If player `i`'s runs were popped right away (they are among the smallest), the squad in the heap has all members at least as fit as `i`, so its true strength is **at least** `sum × f[i]`. Our candidate is never **more** than a real squad's strength, and the true best squad is scored exactly when its own anchor is reached. So the largest candidate is the answer.

Let's see that argument on the first sample. When the player `(7, 3)` is the anchor, the heap holds 7, 8 and 10, and the candidate is `25 × 3 = 75`. That squad, runs 10, 8 and 7, really has fitness 5, 7 and 3, so its minimum is 3 and 75 is its true strength. At the next player, `(12, 2)`, the 7 leaves, and the heap holds 8, 10 and 12. The candidate `30 × 2 = 60` is again a real squad: its least fit member is the 12-run player with fitness 2. Now imagine a case where the new player's runs are popped at once: say the next player had runs 1 and fitness 2. The heap would still hold 7, 8 and 10, whose true minimum is 3, and the candidate would be `25 × 2 = 50`, **less** than that squad's real strength of 75. A candidate can be too low, never too high, and the squad's real value was already counted at its own anchor.

A **recap**:

1. Sort by fitness, high to low.
2. Min-heap of runs, size at most `k`, with a running sum.
3. For each player: push, add; if size `> k`, pop the smallest and subtract; candidate `sum × f[i]`.
4. Print the largest candidate.

Here is the pseudocode:

```text
sort players by fitness, highest first
heap = empty min-heap, total = 0, best = 0
for each player (r, f) in that order:
    push r into heap; total = total + r
    if size of heap > k:
        total = total - pop the smallest from heap
    best = max(best, total * f)
return best
```

Let's run it by hand on the first sample, `k = 3`. Sorted by fitness from high to low: `(2, 9) (4, 8) (8, 7) (10, 5) (7, 3) (12, 2)`.

```text
(2, 9):   push 2    heap {2}          total 2    2 * 9  = 18    best 18
(4, 8):   push 4    heap {2, 4}       total 6    6 * 8  = 48    best 48
(8, 7):   push 8    heap {2, 4, 8}    total 14   14 * 7 = 98    best 98
(10, 5):  push 10   size 4 > 3, pop 2
                    heap {4, 8, 10}   total 22   22 * 5 = 110   best 110
(7, 3):   push 7    size 4 > 3, pop 4
                    heap {7, 8, 10}   total 25   25 * 3 = 75    best 110
(12, 2):  push 12   size 4 > 3, pop 7
                    heap {8, 10, 12}  total 30   30 * 2 = 60    best 110
answer 110
```

The same rows as the brute force table, but each one cost one push and at most one pop, not a fresh sort. Look at the row of `(10, 5)`: the heap had to drop the 2, the smallest runs, to make room for the 10. The squad 10, 8, 4 is the best squad of the whole trial, and it appears in the heap for exactly one row: the next player, `(7, 3)`, already pushes the 4 out.

And the second sample's trial 2, `k = 5`, players `(3, 4) (6, 2)`:

```text
(3, 4):   push 3    heap {3}          total 3    3 * 4  = 12    best 12
(6, 2):   push 6    heap {3, 6}       total 9    9 * 2  = 18    best 18
answer 18
```

The heap never reaches size 5, and that is fine: we scored after every player.

Let's also run the fourth example, `k = 3`, players `(9, 1) (8, 2) (7, 3) (6, 4) (5, 5)`, where fitter players score less. Sorted from the fittest: `(5, 5) (6, 4) (7, 3) (8, 2) (9, 1)`.

```text
(5, 5):   push 5    heap {5}          total 5    5 * 5  = 25    best 25
(6, 4):   push 6    heap {5, 6}       total 11   11 * 4 = 44    best 44
(7, 3):   push 7    heap {5, 6, 7}    total 18   18 * 3 = 54    best 54
(8, 2):   push 8    size 4 > 3, pop 5
                    heap {6, 7, 8}    total 21   21 * 2 = 42    best 54
(9, 1):   push 9    size 4 > 3, pop 6
                    heap {7, 8, 9}    total 24   24 * 1 = 24    best 54
answer 54
```

The best moment came in the middle of the walk, when the heap first became full. After that, every new player brought more runs but a lower fitness, and the trade was a loss.

**Remaining problem #1: ties in fitness.** Players with equal fitness can come in any order. When the first of them is processed, the heap may not yet hold the others, so its candidate may be smaller. But the last of them sees all of them, with the same fitness, so the best squad for that fitness is still scored.

**Remaining problem #2: overflow.** The sum of runs reaches `10^11`, which already needs 64 bits, and the product reaches `10^17`. In Java, `total * fit[i]` with both `long` is safe; with an `int` total, the sum wraps long before the product is formed.

**Remaining problem #3: `k ≥ n`.** Then the heap never pops, and the code still works: the sum grows by every player, and the candidates are the prefix sums times the fitness. No special case is needed, which is a good sign that the loop is written in the right shape.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the sort by fitness **from high to low**? Yes.
- Is the heap a **min-heap**? C++ needs `greater<long long>`; Java's `PriorityQueue` and Python's `heapq` are min-heaps already.
- Do we score **after every player**, not only when the heap is full? Yes.
- Are `total` and `best` **64-bit**? Yes; JavaScript uses `BigInt` for the product.
- Do we reset the heap, the total and the best for **every trial**? Yes: they live inside the function.
- C and JavaScript carry a small hand-written min-heap.

[[code-tabs]]

> **Note:** Before writing the loop, write its **invariant** in one sentence: "after processing the players with fitness at least `x`, the heap holds the `k` largest of their runs, and `total` is their sum". Every line of the loop exists to keep that sentence true. Writing the invariant first is one of the most reliable ways to avoid off-by-one and wrong-heap mistakes.

> **Note:** See how short the loop is. The real work was the anchor idea: fix the minimum, and the rest becomes the top-k pattern from the lesson.

## Testing / Reflection

Let's watch the code on the first sample. Each player in turn becomes the least fit member; the heap keeps the best `k` runs among the fitter players.

[[visual:squad-dry-run]]

### What is the time complexity?

The sort costs `O(n log n)`. Each player is pushed once and popped at most once, `O(log k)` each. The time complexity is `O(n log n)` per trial, and `O(N log N)` over the file with `N ≤ 10^5`. On our 80000-player anti test that is a few million steps, against about `6 · 10^9` for the nested loops.

### What is the space complexity?

The heap holds at most `k` runs, and the sorted order takes `n` entries: `O(n)`.

A finer look at the time: the heap has at most `k + 1` values, so each push and pop costs `O(log k)`, and the loop is `O(n log k)`. With `k = 3`, as in our flat anti test, the heap work is tiny, and the sort dominates. With `k` near `n`, both parts are `O(n log n)`. Either way, far from `O(n^2)`.

### Interesting observations

- **Fix one part of the score.** "Sum times minimum" became "for each possible minimum, the best sum". This trick works for many scores built from a sum and a min or max, and it is often the first step.
- The order of the sort decides what "seen so far" means. Sorting by fitness from high to low makes "seen so far" equal to "at least as fit". Sorting the other way would make it "at most as fit", the wrong set.
- The heap is the top-k pattern from the lesson, used as a **running** answer: after each new player, its sum is the best `k` runs of everyone seen so far.
- The candidates are **lower bounds** that become exact at the right moment. This is a common shape for "try every X as the minimum" methods: a candidate may undercount, but never overcounts, and the best answer is reached exactly once.
- We never needed to know which squad wins. The anchor argument shows the best squad is scored at its own anchor, and every other candidate is a real squad's strength or less.
- This problem uses the lesson's top-k pattern **inside** a sweep. In the lesson, top-k answered one question about a fixed list. Here the list grows by one player at a time, and we ask the same question after every step. The heap makes each new answer cost `O(log k)` instead of a fresh sort.
- A bigger `k` never hurts: the heap just keeps more players. With `k ≥ n`, nothing is ever popped, and the answer is the best of `(sum of the fittest i players) × (fitness of player i)`.

### Common mistakes

- **Scoring before pushing.** If the candidate `total × f[i]` is computed before player `i` is added, the squad scored does not contain anyone with fitness `f[i]`, and the best squad of sample 1, whose anchor is the 10-run player, is missed. Push first, then score.
- **Scoring only full squads.** "At most `k`" includes every smaller size; our `star` tests and `k > n` tests catch it.
- **A max-heap.** It throws out the best batter. Our edge tests have a star who must stay.
- **Sorting by runs.** Runs do not decide who may join a squad; fitness does. If you sort by runs, the heap holds the best batters, but you no longer know the smallest fitness among them without scanning.
- **`int` for the sum.** Our `big` tests have thousands of 10-lakh-run players in one squad.
- **The product in a JavaScript number.** It loses digits above `2^53`; use `BigInt`.
- **A subtracting comparator in Java.** Sorting by fitness with `(a, b) -> fit[b] - fit[a]` works here because fitness is at most `10^6`, but it is a bad habit: with values near `2 · 10^9` the subtraction overflows and the sort order breaks. Use `Long.compare` or `Integer.compare`.
- **Not resetting between trials.** The heap and the sum belong to one trial, and so does the best strength found so far.
- **Rebuilding the pool for every player.** Correct, but `O(n^2)`, and our anti tests are built to make it slow.

### Edge cases our tests check

One player, `k = 1`, `k` far above `n`, the largest values, extreme trade-offs between runs and fitness, every player the same, fitter players scoring fewer runs, fitness ties at two levels, a star who must stay in the heap, sums past `2^31`, answers up to about `5 · 10^15` in our files, and up to `10^4` trials in a file.

### Interview follow-ups

- "Print the squad, not only the strength." Store `(runs, index)` in the heap, remember the anchor where the best was found, and rebuild the top `k` at that anchor.
- "The strength is sum of runs times the **largest** fitness." Then sort from low to high, so "seen so far" means "at most as fit".
- "The squad must have exactly `k` players." Now scoring only full heaps is **right**; say it, and change one line.
- "The squad must have at least `m` players and at most `k`." Score only when the heap has at least `m` players; the heap still keeps at most `k`. Check that with `m = k` this is the same as the follow-up above.
- "Players keep arriving one by one, and after each one the coach wants the best strength so far." If players arrive in any fitness order, the anchor sweep no longer works directly; a sorted structure over fitness, or redoing the sweep, is needed. Say this, and ask whether the players can be processed offline.
- "The answer modulo `10^9 + 7`." Compare the true values first (they fit in 64 bits here) and take the modulo only when you print; the modulo would break the comparison.

**Reflection links a new idea to an old one: fixing the minimum turns "sum times minimum" into a running top-k, and the min-heap of size `k` from the lesson does the rest, one push and one pop per player.**
