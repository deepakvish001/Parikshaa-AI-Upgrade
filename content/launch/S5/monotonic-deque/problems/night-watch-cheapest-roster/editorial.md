## Problem

**Night `i` costs `c[i]` to guard. Choose nights so that every `k` nights in a row hold at least one guard, and make the total cost as small as possible. Print that cost.**

```text
Input          Output
6 3            5
4 2 7 5 3 6
```

Guards on night 2 (cost 2) and night 5 (cost 3) are enough. The blocks of 3 nights are `1-3`, `2-4`, `3-5` and `4-6`. The first two hold night 2, the last two hold night 5. No roster is cheaper, so the answer is 5.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, a rule like "every `k` in a row must contain one" is worth turning around before you code. Ask: "what does this rule say about two **chosen** nights that are next to each other?" A rule about all windows often becomes a much simpler rule about gaps.

Let's break the statement into its **key parts**:

- We choose a **set of nights** to guard. Any set is allowed, even all nights.
- The **rule**: every block of `k` nights in a row has at least one chosen night.
- We pay `c[i]` for each chosen night. We want the **smallest total**.
- We print only the cost, not the nights.
- Up to `100000` nights, costs up to `100000`. The answer can be as large as `100000 · 100000 = 10^10`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long cheapestRoster(const vector<long long>& c, int k);  // smallest total cost
```

### Questions about the input

- Can `k` be 1? **Yes.** Then every night is a block of one, and every night needs a guard.
- Can `k` be `n`? **Yes.** Then there is one block, the whole list, and one guard on the cheapest night is enough.
- Are costs ever 0? **No.** Every cost is at least 1, so extra guards always cost something.
- Is there always an answer? **Yes.** Guarding every night follows the rule.

### Questions about the output

- One number? **Yes**, the total cost.
- Does it fit in 32 bits? **No.** With `k = 1`, `n = 100000` and every cost `100000`, the total is `10^10`. Use `long long` or `long`.

### Questions about the speed

- How many nights? **Up to `100000`.**
- Can we try all sets of nights? **No.** There are `2^n` sets.
- Can we spend `O(k)` per night? **No.** With `n = 100000` and `k = 50000` that is `5 · 10^9` steps.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 3, c = 4 2 7 5 3 6   ->  nights 2 and 5, total 5
```

**Why this example?** It is the first sample. The two cheapest nights, 2 and 5, are exactly 3 apart, so together they cover every block. It also shows that we do not need a guard on the first or on the last night.

```text
k = 2, c = 9 1 9 9 1   ->  nights 2 and 4, total 10
```

**Why this example?** Night 5 is cheap, but it does not help much. Nights 3 and 4 form a block, so one of them must be guarded, and both cost 9. Once we pay for night 4, night 5 is not needed: block `4-5` already holds night 4. A roster that **must** end on night 5 pays `1 + 9 + 1 = 11`.

```text
k = 3, c = 1 9 9 9 1   ->  night 3 alone, total 9
```

**Why this example?** The two cheap nights 1 and 5 look tempting, but they are 4 apart, so block `2-4` would be empty. One guard on night 3 covers all three blocks for 9. Taking night 1 and night 5 and "one more somewhere" costs at least `1 + 9 + 1 = 11`. Cheap nights are not always the answer.

### Turning the rule into gaps

Write the chosen nights in order: `g1 < g2 < ... < gm`. What does the rule say about them?

- The block `1..k` must hold a chosen night, so **the first guard is on a night `<= k`**.
- The block `n - k + 1..n` must hold one, so **the last guard is on a night `>= n - k + 1`**.
- Take two guards next to each other, `g` and `g'`, with no guard between them. If `g' > g + k`, then the block `g + 1 .. g + k` holds no guard, which breaks the rule. So **two neighbouring guards are at most `k` nights apart**.

And the other way round: if the first guard is `<= k`, the last is `>= n - k + 1`, and neighbouring guards are at most `k` apart, then every block of `k` nights holds a guard. A block that started after one guard and ended before the next would need a gap of more than `k`.

There is a neat way to say all three conditions at once. Put a **pretend guard on night 0** and another **on night `n + 1`**, both free. Then the rule is simply: **every two neighbouring guards, pretend ones included, are at most `k` nights apart.** The first condition becomes "`g1 - 0 <= k`", and the last becomes "`(n + 1) - gm <= k`".

> **Note:** Pretend items at both ends are a common trick. They turn "special rules for the first and the last" into the same rule as everywhere else, so the code has no special cases.

### Brute force

Now a DP is natural. Let `best[i]` be the cheapest way to guard nights `0..i` with a guard on night `i` and every gap at most `k`. The guard before `i` is on some night `j` with `i - k <= j <= i - 1`, and `j >= 0`. So:

```text
best[0] = 0
best[i] = c[i] + min(best[j] for j in i - k .. i - 1, j >= 0)
answer  = best[n + 1], with c[n + 1] = 0
```

```python
best = [0] * (n + 2)
for i in range(1, n + 2):
    best[i] = cost[i] + min(best[max(0, i - k):i])
print(best[n + 1])
```

This is correct, and it is our brute force for small tests. But each `best[i]` looks at up to `k` earlier values. For `n = 100000` and `k = 50000` that is about `5 · 10^9` steps. Our anti tests are built exactly like that, and a C++ version of this loop runs for several seconds.

### A tempting greedy that fails

Before we speed up the DP, let's check whether we even need it. A natural greedy: cut the nights into blocks `1..k`, `k + 1..2k`, and so on, and hire the cheapest night in each block.

```text
k = 3, c = 1 9 9 9 1
blocks: [1 9 9] [9 1]  ->  nights 1 and 5, total 2
```

The total 2 is below the true answer 9, which is a sure sign that something is broken. Nights 1 and 5 are 4 apart: block `2-4` is empty. The cheapest night of one block can be at its start and the cheapest of the next block at its end, up to `2k - 1` apart. The greedy can also be too expensive: on `9 1 9 9 1` with `k = 2`, it takes nights 2, 3 (or 4) and 5, total 11, while the answer is 10.

**Lesson: a greedy needs a proof. Here the choice in one block changes what the next block needs, and that dependency is the signal for a DP.**

### Optimal

Look at the DP again:

```text
best[i] = cost[i] + min(best[i - k .. i - 1])
```

As `i` grows by one, the range `i - k .. i - 1` slides right by one: `i - 1` joins, and `i - k - 1` leaves. That is a **sliding window minimum** over the array `best`, and the lesson's deque does it in amortized `O(1)` per step. The only difference from the lesson is that the array is being **built as we go**: `best[i]` is computed from the window, and only then does it join the deque for later nights.

The deque holds nights whose `best` values **rise** from front to back. For each `i` from 1 to `n + 1`, in this order:

1. **Drop the front** if it is `< i - k`. That night is too far back to be the previous guard.
2. **Read** the front: `best[i] = cost[i] + best[front]`.
3. **Pop from the back** while `best[back] >= best[i]`. Those nights are never better than `i` again: `i` is at least as cheap and stays in the window longer.
4. **Push `i`**.

We start with the deque holding night 0, the free pretend guard.

```python
def cheapest_roster(c, k):
    n = len(c)
    cost = [0] + c + [0]
    best = [0] * (n + 2)
    dq = deque([0])
    for i in range(1, n + 2):
        if dq[0] < i - k:
            dq.popleft()
        best[i] = cost[i] + best[dq[0]]
        while dq and best[dq[-1]] >= best[i]:
            dq.pop()
        dq.append(i)
    return best[n + 1]
```

Why is the deque never empty when we read it? Night `i - 1` was pushed in the step before, and `i - 1 >= i - k` because `k >= 1`, so it is never dropped as too old. So at least one night is always in the window.

Let's run it by hand on the first sample, from index 0, with `k = 3`. `cost` is `0 4 2 7 5 3 6 0`:

```text
i  cost  drop front?   front  best[i]       pops at back   deque after
1  4     -             0      4 + 0 = 4     -              [0, 1]
2  2     -             0      2 + 0 = 2     1 (4 >= 2)     [0, 2]
3  7     -             0      7 + 0 = 7     -              [0, 2, 3]
4  5     0 < 1: drop   2      5 + 2 = 7     3 (7 >= 7)     [2, 4]
5  3     -             2      3 + 2 = 5     4 (7 >= 5)     [2, 5]
6  6     2 < 3: drop   5      6 + 5 = 11    -              [5, 6]
7  0     -             5      0 + 5 = 5     -              done
```

The answer is `best[7] = 5`. Follow it back: night 7 took night 5, night 5 took night 2, night 2 took night 0. So the guards are nights 2 and 5, exactly the roster we found by hand.

Look at row `i = 4`. The pretend night 0 is dropped: a guard on night 4 cannot follow a guard on night 0, because nights 1, 2 and 3 would have none. Look at row `i = 6`. Night 2 is dropped: from night 2 to night 6 is a gap of 4. And look at row `i = 7`. The pretend final night picks night 5, not night 6: the answer does not need a guard on the last night.

Let's also run the second sample, `9 1 9 9 1` with `k = 2`, because it shows an equal pair and an expensive answer at the end. `cost` is `0 9 1 9 9 1 0`:

```text
i  cost  drop front?   front  best[i]       pops at back   deque after
1  9     -             0      9 + 0 = 9     -              [0, 1]
2  1     -             0      1 + 0 = 1     1 (9 >= 1)     [0, 2]
3  9     0 < 1: drop   2      9 + 1 = 10    -              [2, 3]
4  9     -             2      9 + 1 = 10    3 (10 >= 10)   [2, 4]
5  1     2 < 3: drop   4      1 + 10 = 11   -              [4, 5]
6  0     -             4      0 + 10 = 10   -              done
```

In row `i = 4`, `best[3]` and `best[4]` are both 10, and night 3 is popped. That is safe: night 4 is just as cheap and stays in the window one step longer. In row `i = 6`, the pretend night takes night 4 with 10, not night 5 with 11. So the cheap night 5 is **not** in the best roster, which surprises most people the first time.

### Wrong turns

A first wrong turn is to print `best[n]` instead of `best[n + 1]`. It looks natural, because night `n` is the last real night, but `best[n]` is the cheapest roster **with a guard on night `n`**. On `9 1 9 9 1` with `k = 2` it gives 11 instead of 10. On a test where the last night is very expensive, it is far off. **Lesson: say in words what your DP value means, including its condition. "With a guard on night `i`" is a condition, and the answer must not have it.**

A second wrong turn is the greedy above. **Lesson: when a choice in one part changes what the next part needs, try a DP before a greedy.**

A third wrong turn is `int` totals in Java or C++. With `k = 1` every night is guarded, and `100000` nights at `100000` each is `10^10`. An `int` wraps round after `2147483647` and prints a wrong number, sometimes a negative one. **Lesson: before you choose a type, multiply the largest count by the largest value.**

A fourth wrong turn is the order inside the loop: if you push `i` **before** computing `best[i]`, the deque compares an unknown value. If you compute `best[i]` **before** dropping the old front, you can use a night that is too far back. **Lesson: drop, read, then push.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `cost[0] = 0` and `cost[n + 1] = 0`? Yes: the two pretend guards are free.
- Does the deque start with night 0? Yes.
- Is the front dropped when it is `< i - k`, before `best[i]` is read? Yes. Night `i - k` itself is still allowed: the gap from `i - k` to `i` is exactly `k`.
- Is `best[i]` computed before `i` is pushed? Yes.
- Is the answer `best[n + 1]`? Yes.
- Are `best` and the answer 64-bit? Yes.

A few notes on the languages:

- **C++**: `vector<long long>` for `cost` and `best`, `deque<int>` for the nights.
- **Java**: `long[]` for the totals, an `int[]` deque with `head` and `tail`.
- **Python**: integers never overflow; `collections.deque` for the nights.
- **C**: `long long` and `%lld`.
- **JavaScript**: totals stay below `10^10`, far under `2^53`, so plain numbers are exact.

[[code-tabs]]

The code is the lesson's sliding window minimum with one extra line: the value that joins the window is computed from the window itself.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each night reads the cheapest earlier roster from the front, the front drops nights that are too far back, and the pretend last night collects the answer.

[[visual:night-watch-dry-run]]

### What is the time complexity?

Every night from 0 to `n + 1` is pushed once and popped at most once, from the front or from the back. So the time complexity is **O(n)**.

| version | work per night | worst test |
|---|---|---|
| try every set of nights | - | `2^n` sets |
| DP, scan `k` earlier nights | `O(k)` | about `5 · 10^9` steps |
| DP with a deque | amortized `O(1)` | about `2 · 10^5` pushes and pops |

Let's count the anti test exactly. It has `n = 100000` and `k = 50000`. The scanning DP does about `k` steps for each of the last `50000` nights and fewer for the first ones: roughly `50000 · 50000 + 50000 · 25000`, about `3.75 · 10^9` minimum checks. The deque does at most `100002` pushes and `100002` pops.

### What is the space complexity?

`cost` and `best` have `n + 2` entries, and the deque holds at most `k + 1` nights: **O(n)**. If memory were tight, we could keep `best` only inside the deque, as pairs `(night, best)`, because no other value is ever read again.

### Why the deque gives the true minimum

At the moment we read the front for night `i`, the deque holds exactly the nights `j` in `i - k .. i - 1` such that no later night in that range has `best <= best[j]`. Every other night in the window is "beaten" by a later, cheaper-or-equal one. A beaten night can never be the unique minimum, because its beater is in the window too. So the minimum is among the deque's nights, and since their `best` values rise from front to back, the front holds it. Each step keeps this true: the back pops remove exactly the nights that `i` beats, and the front drop removes the one night that left the range.

### Why this order of the four steps

The four steps are drop, read, pop, push, and each other order breaks something:

- **Read before drop**: the front may be a night that is more than `k` back. On the first sample, night 4 would read night 0 and get `best[4] = 5`, a roster with nights 1, 2 and 3 all unguarded.
- **Push before read**: `best[i]` is not known yet, so the back pops compare against a value that is still 0. In Python it is 0 from the start, so every older night would be popped, and the front would be night `i` itself.
- **Pop the back before read**: same problem, `best[i]` is not known.

The rule to remember: **the window for night `i` is made of nights before `i`.** So `i` joins only after it has been answered. In the lesson's plain window maximum the new item belongs to its own window, so it is pushed first. Here it does not, so it is pushed last.

### Is the deque the only fast way?

No, but it is the simplest. A balanced tree or a heap of `(best, night)` pairs also gives the window minimum, in `O(log n)` per step: push each new pair, and when reading, throw away pairs whose night is too old. That is `O(n log n)` overall and fast enough here. A segment tree over `best` works too. The deque wins because each night is touched only twice and the code is ten lines. Knowing the heap version still helps: when the window is not a simple sliding range, for example when it depends on the costs, the heap may be the tool that still works.

### Interesting observations

- The DP never needs to know **which** nights were chosen to compute the cost. If you want the roster too, store for each `i` the night `j` it took from the front, and walk back from `n + 1`.
- When `k = 1`, the deque holds one night all the time, and the answer is the sum of all costs.
- When `k = n`, `best[i] = c[i]` for every real night, and the answer is the smallest cost.
- The values `best[i]` are not sorted in general. Only the ones kept in the deque are.
- Because all costs are positive, an optimal roster never has two guards closer than needed for no reason. But the DP does not need this fact: it simply takes the cheapest choice.

### Recovering the roster

The secretary will want names on the roster, not only a total. Add one array, `from`, and when you compute `best[i]`, store `from[i] = front`. After the loop, start at night `n + 1` and jump: `n + 1`, `from[n + 1]`, `from[from[n + 1]]`, and so on, until you reach night 0. Every real night you land on is a guard. On the first sample the jumps are `7 -> 5 -> 2 -> 0`, so the guards are nights 5 and 2. The extra array costs `O(n)` memory and no extra time. This is the usual way to turn any "best value" DP into "best choice" output: remember which earlier state gave the best, and walk back.

### Reading the code once more

Read the loop as four sentences. "A night more than `k` back cannot be my previous guard." "My best is my cost plus the cheapest previous guard." "Nights behind me that are not cheaper than me are useless from now on." "I am now a possible previous guard for later nights." If each sentence is clear, the code is clear. The pretend nights 0 and `n + 1` make the first and the last sentence true for every night, with no special case.

### How to test your own code

Before you submit, try these small cases by hand:

- `5 2` with `9 1 9 9 1`: must print `10`. This catches `best[n]`.
- `5 3` with `1 9 9 9 1`: must print `9`. This catches the block greedy.
- `4 2` with `1 1 1 100000`: must print `2`. The last night must not be forced.
- `6 1` with `3 1 4 1 5 9`: must print `23`, the sum.
- A large test with `k = 1` and every cost `100000`: must print `10000000000`.

Then write the brute force from above and compare on a few hundred random tests with `n` up to 12 and costs from 1 to 10. Small costs make many equal totals, which is where order and tie bugs hide.

### Where this shows up for real

"At least one in every `k`" rules are everywhere in planning. A factory needs a quality check at least once in every `k` hours. A bus route needs a refuelling stop at least every `k` kilometres. A hospital ward needs a senior doctor on duty at least once in every `k` shifts. A water pipe needs a pressure valve at least every `k` metres. Each choice has a cost, and the cheapest plan is exactly this DP. The deque turns it from "slow but right" into "fast and right" when `k` is large.

### Common mistakes

- Printing `best[n]`, which forces a guard on the last night.
- Forgetting the pretend night 0, so the first guard is allowed to be after night `k`.
- Dropping the front with `<= i - k`, which forbids a gap of exactly `k`.
- Pushing `i` before computing `best[i]`.
- Using `int` totals.
- Hiring the cheapest night of each block of `k`.
- Scanning the last `k` nights for every night: right, but too slow.

### Edge cases our tests check

One night, `k = 1` (every night guarded), `k = n` (one guard), all costs equal, two cheap nights just too far apart, cheap nights exactly `k` apart, a very expensive last night, a single middle guard that covers everything, large tests with `k = 50000` and `k = 60000` against the slow scan, and a total of `10^10` against `int`.

### Interview follow-ups

- "Also print the nights you chose." Store `from[i] = front` when you compute `best[i]`, then follow `from` back from `n + 1` to 0.
- "On some nights no guard is available at all." Never push such a night into the deque, and never compute a `best` for it. If the deque ever becomes empty when a night needs it, no roster follows the rule, so print `-1`.
- "Two guards are needed in every `k` nights." The state must remember the last two guards, and the simple window minimum is not enough any more. A good question to discuss, not to code in ten minutes.
- "The costs change during the month, and the secretary asks again after each change." Recomputing is `O(n)` per question. Faster updates need a segment tree over the DP, which is a topic for later.
- "Two guarded nights may not be next to each other: the agency needs a night off in between." Then the previous guard is on one of the nights `i - k .. i - 2`. The window is still a sliding range, only shifted: push night `i - 1` into the deque at step `i + 1` instead of right after it is computed.
- "Maximise instead: each guard brings a reward that can be negative, and we want the most reward with gaps of at most `k`." Then it is a window **maximum**, and the pretend end points stay the same.

**Reflection: a rule about every window became a rule about gaps between neighbours, the pretend guards at both ends removed the special cases, and the DP's "best of the last `k`" is a sliding window minimum that the deque answers in amortized O(1).**
