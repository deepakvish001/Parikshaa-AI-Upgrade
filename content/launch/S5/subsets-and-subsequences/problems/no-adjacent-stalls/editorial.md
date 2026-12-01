## Problem

**`n ≤ 30` stalls stand in a row. Choose a set of stalls with no two neighbours and a total footfall of at least `S`. Count such sets. The empty set counts only when `S = 0`.**

```text
Input      Output
4 5        2
3 1 4 2
```

The sets without neighbours are `{}`, `{3}`, `{1}`, `{4}`, `{2}`, `{3, 4}`, `{3, 2}` and `{1, 2}` (written by footfall). Only `{3, 4}` (7) and `{3, 2}` (5) reach 5.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Two questions matter most here: "what exactly is a neighbour?" (only `i` and `i + 1`; the row does not wrap around) and "does the empty set count?" (yes, when `S = 0`). Both change the answer on small tests.

Let's break the statement into its **key parts**:

- The stalls are in **one row**: stall `i` has the neighbours `i - 1` and `i + 1`. The first and the last stall are **not** neighbours.
- We choose a **set** of stalls, with **no two neighbours** in it.
- The set's footfall, the **sum** of its stalls, must be **at least `S`** (`≥`, not `>`).
- We **count** the sets. We do not print them.
- The **empty set** has footfall 0, so it counts exactly when `S = 0`.
- Equal footfalls at different stalls make **different** sets.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countWays(int i, long long need) {
    // stalls 0..i-1 are decided; need = footfall still missing
    // return how many ways to finish the choice from stall i on
}
```

We don't know the body yet. But the arguments already say how we will think: decide the stalls from left to right, and carry what is still missing.

### Questions about the input

- Can `n` be 1? **Yes.** Then the sets are `{}` and the single stall.
- Can `S` be 0? **Yes.** Then every set without neighbours counts.
- Can `S` be bigger than any reachable total? **Yes.** Then the answer is 0.
- Can footfalls repeat? **Yes.**
- Is a footfall ever 0 or negative? **No**, from 1 to `10^6`. This will matter for the pruning.

### Questions about the numbers

- How big is a total? **At most 15 stalls of `10^6`**, so `1.5 · 10^7`. It fits in 32 bits.
- How big is the answer? **At most 2178309** for `n = 30`, when `S = 0`. We will see where this number comes from.
- Could `need` become negative? **Yes**, once the total passes `S`. That is fine: a negative `need` just means "already enough".

### Questions about the output

- One number? **Yes.**
- Is 0 possible? **Yes**, when no set reaches `S`.

> **Note:** "At least `S`" with positive values is good news for a search: once a branch has reached `S`, it stays reached, and once a branch can no longer reach `S`, adding stalls will never help. Both facts give ways to stop early.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

The lesson's pick/not-pick recursion decides one item at a time. Here there is one twist: if we **pick** stall `i`, then stall `i + 1` is **forbidden**, so we do not even look at it and jump to `i + 2`. If we **skip** stall `i`, stall `i + 1` is still free, so we go to `i + 1`.

Here is the tree for the first sample, `[3, 1, 4, 2]`, without any pruning. Each node shows the next stall to decide; a left branch skips it, a right branch picks it and jumps two places.

```text
                               i=0
                 skip 3 /               \ pick 3
                 i=1                         i=2
          skip 1 /     \ pick 1       skip 4 /     \ pick 4
           i=2           i=3            i=3          i=4: {3,4}
      skip 4 /  \ pick 4   / \          /  \
        i=3    i=4:{4}  i=4  i=5      i=4   i=5
        /  \           {1}  {1,2}     {3}  {3,2}
     i=4   i=5
     {}    {2}
```

The leaves are the 8 sets without neighbours: `{}`, `{2}`, `{4}`, `{1}`, `{1, 2}`, `{3}`, `{3, 2}` and `{3, 4}`. Two of them reach 5.

Now three examples.

```text
n = 1, S = 0, a = [7]   ->  2
```

**Why this example?** The smallest case, and `S = 0`. The sets are `{}` and `{7}`, and both count. A solution that forgets the empty set prints 1.

```text
n = 2, S = 3, a = [2, 2]   ->  0
```

**Why this example?** The only way to reach 3 is to take both stalls, and they are neighbours. A solution that allows neighbours prints 1. It is the smallest test of the fire rule.

```text
n = 5, S = 0, a = [5, 5, 5, 5, 5]   ->  13
```

**Why this example?** With `S = 0` the answer is simply the number of sets without neighbours: 1 empty, 5 singles, 6 pairs (`{0,2}, {0,3}, {0,4}, {1,3}, {1,4}, {2,4}`) and 1 triple `{0, 2, 4}`. That is 13, a Fibonacci number. This example shows how big the tree is.

Some observations:

- **Observation 1:** a set without neighbours is a path in the tree where every "pick" is followed by a jump. Each such set is exactly one leaf, so the leaves are the sets.
- **Observation 2:** let `L(m)` be the number of leaves for `m` stalls. The first stall is skipped (`L(m - 1)` ways for the rest) or picked (`L(m - 2)` ways), so `L(m) = L(m - 1) + L(m - 2)`, with `L(0) = 1` and `L(1) = 2`. That is the Fibonacci rule: `L(m) = fib(m + 2)`. For 5 stalls, `fib(7) = 13`.
- **Observation 3:** `fib(32) = 2178309`. So for `n = 30` the tree has about `2.2 · 10^6` leaves and `4.4 · 10^6` calls: small enough to walk. Compare `2^30 ≈ 1.07 · 10^9` subsets in all: the jump cuts the tree by a factor of about 500.
- **Observation 4:** with positive footfalls, if even **all** the stalls from `i` on (neighbours included) add up to less than what is missing, then **no** choice from `i` on can reach `S`. That branch can be cut at once.

Let's check Observation 2 on the smallest rows, by listing the sets:

```text
m   sets without neighbours (stall numbers)                      L(m)
0   {}                                                           1
1   {}, {0}                                                      2
2   {}, {0}, {1}                                                 3
3   {}, {0}, {1}, {2}, {0,2}                                     5
4   {}, {0}, {1}, {2}, {3}, {0,2}, {0,3}, {1,3}                  8
```

Each row is the row above it (stall 0 skipped, the rest shifted by one) plus the row two above (stall 0 picked, stall 1 skipped). `5 + 3 = 8`, `3 + 2 = 5`: the Fibonacci rule, counted by hand.

### Brute force

The simplest correct idea: every subset of the stalls is a bitmask; keep the masks with no two neighbouring bits, add their footfall and compare with `S`.

```python
count = 0
for mask in range(1 << n):
    if mask & (mask >> 1):
        continue  # two neighbours are both chosen
    total = sum(a[i] for i in range(n) if mask >> i & 1)
    if total >= s:
        count += 1
```

The test `mask & (mask >> 1)` is a neat bit trick from the bitmask lesson: shifting the mask by one lines up each bit with its neighbour, and the AND is non-zero exactly when two neighbours are both set. On the first sample, `mask = 0b0101` (stalls 0 and 2, footfall 3 + 4) passes and counts; `mask = 0b0011` (stalls 0 and 1) is thrown out.

It is correct, but it looks at all `2^n` masks, and for `n = 30` that is about `1.07 · 10^9`, most of them thrown away. **Lesson: when a rule forbids most of the subsets, build only the allowed ones instead of filtering all of them.** The jump-two recursion does exactly that.

### Optimal

We carry `need`, which is `S` minus the footfall picked so far. A frame `countWays(i, need)` answers: "in how many ways can the stalls from `i` on be chosen, with no neighbours, so that they add at least `need`?"

1. **Prune.** If `need > suffix[i]`, where `suffix[i] = a[i] + a[i+1] + ... + a[n-1]`, return 0.
2. **Base case.** If `i ≥ n`, no stall is left. The choice is complete; it counts if `need ≤ 0`: return 1 or 0.
3. **Two trusted calls.** Skip stall `i`: `countWays(i + 1, need)`. Pick stall `i`: `countWays(i + 2, need - a[i])`. Return the sum.

```python
def count_ways(i, need):
    if need > suffix[i]:
        return 0
    if i >= n:
        return 1 if need <= 0 else 0
    skip = count_ways(i + 1, need)
    pick = count_ways(i + 2, need - a[i])
    return skip + pick
```

The first call is `count_ways(0, S)`. The **empty set** needs no special code: it is the path that skips every stall, and its leaf returns 1 exactly when `need = S ≤ 0`, that is, when `S = 0`.

Why carry `need` and not the total picked so far? Both work. With a running `total`, the leaf test is `total >= S` and the prune is `total + suffix[i] < S`. With `need = S - total`, both tests compare one argument with one number: `need <= 0` and `need > suffix[i]`. Fewer moving parts mean fewer places for an off-by-one, and the frame shows directly how far it is from the goal. It is the same choice the lesson made with "the sum still to reach".

Why `i ≥ n` and not `i == n`? A pick at the **last** stall, `i = n - 1`, jumps to `i + 2 = n + 1`. That call must also be a leaf. For the same reason the table `suffix` needs entries up to `n + 1`, both 0:

```python
suffix = [0] * (n + 2)
for i in range(n - 1, -1, -1):
    suffix[i] = suffix[i + 1] + a[i]
```

#### Why the prune is safe

The prune throws away a branch, so we must be sure that branch has **no** valid set that reaches `S`. Take any valid way to finish from stall `i`: it picks some of the stalls `i..n-1`, so its footfall is at most the footfall of all of them, `suffix[i]` (all values are positive, so leaving stalls out never increases a sum). If `need > suffix[i]`, every finish falls short. So the branch has 0 good sets, and returning 0 is exactly right.

Notice that the bound ignores the fire rule: it adds even neighbouring stalls. That makes it weaker than the true best finish, but it is **always** an upper bound, and it costs one table lookup. A sharper bound would cut more, but it would need more work to compute.

> **Note:** A pruning rule is a small proof: "nothing in this branch can be an answer". Write the proof down, even in one sentence, before you write the `if`. Here the proof needs positive values: with negative footfalls, leaving a stall out could raise the sum, `suffix[i]` would no longer be an upper bound, and the rule would have to change.

#### How much does the prune save?

On a random row of 30 stalls with footfalls up to `10^6`, the best total without neighbours was `8906219`. Here is how many calls the recursion made, with and without the prune, for different targets:

```text
S as a share of the best   answer     calls without prune   calls with prune
0%  (S = 0)                2178309    4356617               4356617
50%                        904729     4356617               2717701
75%                        21950      4356617               381473
90%                        165        4356617               76073
100% (S = best)            1          4356617               26067
```

For small `S` almost every set counts, and nothing can be cut: the answer itself is millions, and we visit each counted leaf. For large `S`, the prune removes 90% or more of the work. The worst case is `S = 0`, and even then about `4.4 · 10^6` calls run in well under a second in every language here; Python is the slowest, and it still has room to spare.

#### A second prune: already enough

The prune above stops a branch that can **never** reach `S`. There is a mirror image: a branch that has **already** reached `S`. If `need ≤ 0` at stall `i`, every valid finish counts, whatever it picks, because footfalls only add. The number of valid finishes of the stalls `i..n-1` is the number of sets without neighbours among `m = n - i` stalls, which is `fib(m + 2)` by Observation 2. A table of Fibonacci numbers answers it in one step:

```python
if need <= 0:
    return fib_table[n - i + 2]   # every finish counts
```

With this second rule, `S = 0` takes a single call. The references do not use it, for two reasons: the plain search is already fast enough for `n ≤ 30`, and the first rule is the one every search problem needs, while the second only works because here we count **all** finishes. We show it because it is a good example of the two questions to ask at every node: "can this branch still succeed?" and "has it already succeeded?"

#### Hand run from index 0

Let's run the first sample: `a = [3, 1, 4, 2]`, `S = 5`, so `suffix = [10, 7, 6, 2, 0, 0]`.

```text
countWays(0, 5)          5 <= 10: go on
  countWays(1, 5)        skip 3.  5 <= 7: go on
    countWays(2, 5)      skip 1.  5 <= 6: go on
      countWays(3, 5)    skip 4.  5 > 2: prune, return 0
      countWays(4, 1)    pick 4.  1 > 0: prune, return 0
    countWays(2, 5)      returns 0 + 0 = 0
    countWays(3, 4)      pick 1.  4 > 2: prune, return 0
  countWays(1, 5)        returns 0 + 0 = 0
  countWays(2, 2)        pick 3.  2 <= 6: go on
    countWays(3, 2)      skip 4.  2 <= 2: go on
      countWays(4, 2)    skip 2.  2 > 0: prune, return 0
      countWays(5, 0)    pick 2.  0 <= 0, and i >= n: a leaf, need <= 0, return 1
    countWays(3, 2)      returns 0 + 1 = 1
    countWays(4, -2)     pick 4.  -2 <= 0, i >= n: a leaf, return 1
  countWays(2, 2)        returns 1 + 1 = 2
countWays(0, 5)          returns 0 + 2 = 2
```

The answer is 2: the leaf `countWays(5, 0)` is the set `{3, 2}` (stalls 0 and 3), and `countWays(4, -2)` is `{3, 4}` (stalls 0 and 2). Notice three things. The whole "skip 3" side was cut after only a few calls, because without stall 0 at most 7 is left and the deeper frames could not reach 5. The call `countWays(5, 0)` is the `n + 1` case: it came from a pick at the last stall. And `countWays(4, 1)` was pruned by `suffix[4] = 0`: no stalls left, but 1 still missing.

#### Hand run on the second sample

`a = [5, 5, 5, 5, 5]`, `S = 0`. The prune never fires, because `need ≤ 0 ≤ suffix[i]` everywhere. Every leaf returns 1, so the recursion counts the leaves: `L(5) = L(4) + L(3) = 8 + 5 = 13`. In frames: `countWays(0, 0)` = `countWays(1, 0)` (8 leaves, the sets of stalls 1..4) + `countWays(2, -5)` (5 leaves, the sets of stalls 2..4, each with stall 0 added).

#### One more hand run: a strong stall in the middle

`a = [1, 1000000, 1]`, `S = 1000000`, `suffix = [1000002, 1000001, 1, 0, 0]`.

```text
countWays(0, 1000000)        go on
  countWays(1, 1000000)      skip stall 0.  go on
    countWays(2, 1000000)    skip stall 1.  1000000 > 1: prune, 0
    countWays(3, 0)          pick stall 1.  a leaf, need <= 0: 1
  countWays(1, ...)          returns 1
  countWays(2, 999999)       pick stall 0 (and skip stall 1).  999999 > 1: prune, 0
countWays(0, ...)            returns 1
```

Only `{1000000}` alone works: picking stall 0 forbids stall 1, and after that only 1 visitor is left, which the prune sees at once. The answer is 1.

#### Does the order of the two calls matter?

For counting, no: `skip + pick` and `pick + skip` are the same number. The order only decides **which** leaves are reached first. That matters if we print the sets (the order of the lines changes) or if we stop at the first valid set, as in the "find one and stop" version of the lesson. Then "pick first" usually finds a big total sooner, because it takes stalls early.

#### Wrong turns worth seeing

**Wrong turn 1: picking moves to `i + 1`.** This is the plain pick/not-pick tree of the lesson. It allows neighbours, so it counts every subset with enough footfall. On the first sample it also counts `{3, 1, 4}`, `{1, 4}` and others, and prints 9 instead of 2. For `n = 30` and `S = 0` it would also make `2^31` calls. **Lesson: a rule like "no two neighbours" belongs in the shape of the recursion (where the next call goes), not in a check at the end.**

**Wrong turn 2: "a show needs at least one stall".** Some solutions count a leaf only if something was picked. The statement says the empty set counts when `S = 0`, so on the second sample they print 12 instead of 13. For every `S ≥ 1` they are right, which is why this bug survives many tests. **Lesson: read the rules for the empty case as carefully as the main rule, and test `S = 0` on purpose.**

**Wrong turn 3: base case `i == n`.** With `i == n` as the only base case, a pick at stall `n - 1` calls `countWays(n + 1, ...)`, which is not caught. It reads `suffix[n + 1]` (out of range if the table has `n + 1` entries) and then `a[n + 1]`. In Java and Python that is an exception; in C++ it is undefined behaviour. **Lesson: when a call can jump by two, the base case must be `i >= n`, and every table it reads must be long enough for `n + 1`.**

**Wrong turn 4: pruning with the wrong sign.** Writing `need >= suffix[i]` instead of `need > suffix[i]` throws away the branches that need **exactly** everything that is left. With one stall left and `need` equal to its footfall, that stall alone would reach `S`, and the prune would lose it. **Lesson: an off-by-one in a pruning rule loses answers silently; test the case where the bound is reached exactly.**

#### Why it is correct: a short proof

By the leap of faith, assume `countWays` is right for every bigger `i`. If the prune fires, the answer is 0 by the argument above. If `i ≥ n`, there is one way to finish (choose nothing more), and it is good exactly when `need ≤ 0`. Otherwise, every valid finish either skips stall `i` (then the rest is any valid finish from `i + 1` with the same `need`) or picks it (then stall `i + 1` must be skipped, and the rest is any valid finish from `i + 2` with `need - a[i]`). These two groups do not overlap and cover every finish, so the sum is the count.

#### How deep?

Each call moves `i` forward by 1 or 2, so the stack is at most `n + 1 = 31` frames deep. No language needs a bigger stack here.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a pick jump to `i + 2`, and a skip go to `i + 1`? Yes.
- Is the base case `i >= n`, so that `i = n + 1` is a leaf too? Yes.
- Does `suffix` have `n + 2` entries, with `suffix[n] = suffix[n + 1] = 0`? Yes.
- Is the prune `need > suffix[i]` (strict), checked before the base case? Yes. At a leaf `suffix[i] = 0`, so a leaf with `need > 0` is pruned, and one with `need ≤ 0` counts.
- Does the first call use `need = S`, so the empty set counts only when `S = 0`? Yes.
- Is the count stored in a type that holds 2178309? Yes, even `int` does; the references use 64 bits anyway.

The Python, C++ and Java references keep `ok`, `skip`, `pick` and `total` in named variables, so the dry run can show each frame's result.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Watch `need` go down when a stall is picked, the prune cut the branches that cannot reach 5, and the counts come back up.

[[visual:stalls-dry-run]]

### What is the time complexity?

Without the prune, the tree has `fib(n + 2)` leaves and about twice as many calls, each `O(1)`. So the time complexity is `O(fib(n + 2))`, about `O(1.62^n)`: `4.4 · 10^6` calls for `n = 30`. The prune never adds work and often removes most of it. The brute force is `O(2^n · n)`.

### What is the space complexity?

The recursion is at most `n + 1` frames deep, and the suffix table has `n + 2` entries: `O(n)`.

### Interesting observations

- The rule "no two neighbours" turned a binary tree with `2^n` leaves into a Fibonacci tree with `fib(n + 2)` leaves, just by changing `i + 1` into `i + 2` in one call.
- The number of sets without neighbours follows the Fibonacci rule for the same reason the recursion does: "skip the first" or "pick it and skip the second".
- The prune works because the footfalls are positive. Positive values make "the rest can add at most `suffix[i]`" a true statement.
- The answer for `S = 1` is the answer for `S = 0` minus 1, because only the empty set drops out (every footfall is at least 1). Our edge tests use this pair as a quick self-check: 2584 and 2583 for 16 stalls.
- For `S = 0` the answer is a Fibonacci number and nothing can be pruned: the work is as big as the answer, because the recursion counts its leaves one by one.
- The same subproblem `countWays(i, need)` can appear many times with the same arguments. Remembering those answers is the idea of the next stage, where the count for `S = 0` becomes a loop of 30 steps.

### Common mistakes

- Moving to `i + 1` after a pick, which allows neighbours.
- Dropping the empty set when `S = 0`, or counting it when `S > 0`.
- The base case `i == n` (a pick at the last stall reaches `n + 1`).
- A suffix table of `n + 1` entries.
- Pruning with `>=` instead of `>`.
- Pruning with a bound that is not a real upper bound, such as the footfall of stall `i` alone.
- Treating the first and last stall as neighbours: the row does not wrap around.
- Resetting a shared counter wrongly: if the count is kept in a global variable instead of returned, it must start at 0 before the first call and be read only after it ends.

### Edge cases our tests check

`n = 1` with a target that is 0, reached or missed; two neighbours that would reach `S` only together; `S = 0` (the empty set counts, and the answer is a Fibonacci number: 2584 for 16 stalls, 2178309 for 30); `S = 1` (everything but the empty set); `S` equal to the best total and one more than it; all footfalls equal; a strong middle stall between two weak ones; and random rows up to `n = 30` with small and large targets.

### Interview follow-ups

- "What is the largest footfall a set without neighbours can reach?" The same tree with `max` instead of `+`; the fast version keeps two running values, "best if the last stall is taken" and "best if it is not", as our test generator does.
- "The stalls stand in a circle, so the first and last are neighbours too." Solve twice: once without the last stall, once without the first, and combine the counts carefully (a set that uses neither is counted in both).
- "At most `k` shows." Carry one more argument, the number of shows so far, and prune when it reaches `k`.
- "What if `n` is 100?" `fib(102)` is far too many leaves. Remember the answer of each `(i, need)` pair, or for `S = 0` simply count with the Fibonacci rule. That is the start of dynamic programming.
- "Print every valid set." Keep the chosen stalls in a list with push and pop; the tree is the same, and the output is as big as the answer.
- "Each show also costs money, and the budget is `B`." Carry the money spent as a second argument and prune when it passes `B`. Every new limit is one more argument and one more check, while the tree keeps its jump-two shape.
- "Footfall can be negative (a stall that drives people away)." The suffix prune is no longer valid. Use the sum of the **positive** values from `i` on as the bound instead: it is still an upper bound on any finish.

**Reflection links a new idea to an old one: the lesson's pick/not-pick tree becomes "skip and step one, or pick and step two", and its leaves become the Fibonacci numbers of the first chapter. The prune is the "find one and stop early" idea of the lesson, turned around: stop early when nothing can be found.**
