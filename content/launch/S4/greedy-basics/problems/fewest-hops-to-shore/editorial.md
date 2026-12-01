## Problem

**`n` stones cross a river in a line. From stone `i` you may hop forward to any stone from `i + 1` to `i + a[i]`. Starting on stone 1, print the fewest hops to reach stone `n`, or -1 if it cannot be reached.**

```
Input:
8
2 3 0 1 4 0 0 1

Output:
3
```

The route 1 → 2 → 5 → 8 uses 3 hops: stone 1 (number 2) reaches stone 2, stone 2 (number 3) reaches stone 5, and stone 5 (number 4) reaches stone 8. No route with 2 hops exists.

## Understand The Problem

This is the big brother of `stepping-stones-reach-end`. There the question was "can we get there at all?". Now we also want the **fewest hops**, and that changes what we have to keep track of.

Let's fix the words first.

- **A hop** goes from stone `i` to any stone `j` with `i < j ≤ i + a[i]`. The number on the stone is the **longest** hop, not the only one. A shorter hop is always allowed.
- **A stone with 0** is a dead end: you can stand on it, but you cannot leave it.
- **The last stone's number never matters.** Once Chhotu stands on stone `n`, he is done.
- **We print a count**, not the route. If 2 routes both need 3 hops, the answer is 3 either way.

Here is Sample 1 with 0-based indexes, the way the code will see it. We also write how far each stone throws, `i + a[i]`:

| index i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 2 | 3 | 0 | 1 | 4 | 0 | 0 | 1 |
| i + a[i] | 2 | 4 | 2 | 4 | 8 | 5 | 6 | 8 |

Index 7 is the far bank. The route 0 → 1 → 4 → 7 is the route from the Problem section in 0-based form.

The shape of the solution, before we know it:

```
read n and a[0..n-1] -> walk the stones once, counting hops layer by layer -> print the count or -1
```

### Questions about the input

- How many stones? **From 1 to 2 · 10^5.**
- How big is a number? **From 0 to 10^6.** It can be much bigger than the stones left; then the stone simply reaches the far bank.
- Can the first stone be 0? **Yes.** Then Chhotu cannot move, and the answer is -1 unless `n = 1`.
- Can we hop backward? **No.** Every hop moves forward by at least 1 stone.

### Questions about the output

- What if `n = 1`? **Print 0.** Chhotu already stands on the far bank.
- What if stone `n` is out of reach? **Print -1.**
- How big can the answer be? At most `n - 1`, when every hop moves by just 1 stone. That is below 2 · 10^5, so an `int` is enough for the count. The reach `i + a[i]` is at most about `2 · 10^5 + 10^6`, which also fits, but our code keeps it in 64 bits anyway, so a bigger limit would not hurt.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's solve a few cases by hand.

**Example 1:** Sample 1 above, `a = 2 3 0 1 4 0 0 1` → `3`.

**Why this example?** The biggest hop from stone 1 lands on a 0. A rule that "always hops as far as it can" gets stuck at once, while a shorter first hop leads to the answer. It also has 2 dead ends near the end (indexes 5 and 6) that the right route jumps over.

**Example 2:** Sample 2, `a = 3 2 1 0 4` → `-1`.

**Why this example?** Every stone before index 3 reaches index 3 at most, and index 3 has a 0. It is a wall. The answer -1 comes not from a 0 on the first stone but from a 0 that every route must step on.

**Example 3:** Sample 3, `a = 2 1 1 0` → `2`.

**Why this example?** From index 0 we can reach index 1 or index 2, and both carry the number 1. They look equal, but index 2 throws 1 stone farther, because it starts 1 stone farther. A rule that compares only the numbers on the stones picks the wrong one on such a tie.

Let's answer Example 1 by hand, by layers. **Layer 0** is where we start: index 0. **Layer 1** is every stone 1 hop can reach: index 0 throws up to index 2, so layer 1 is indexes 1 and 2. **Layer 2** is every new stone that a stone of layer 1 reaches: index 1 throws up to 4, index 2 throws up to 2, so layer 2 is indexes 3 and 4. **Layer 3**: index 3 throws up to 4, index 4 throws up to 8, so layer 3 is indexes 5, 6 and 7. Index 7, the far bank, is in layer 3. The answer is 3.

Look at the shape of those layers: `{0}`, `{1, 2}`, `{3, 4}`, `{5, 6, 7}`. **Every layer is a block of neighbouring stones, and the blocks follow each other with no gap.** That is the key observation, and it holds in general:

- If a stone at index `i` can reach index `j`, it can also reach every index between `i + 1` and `j`, because a shorter hop is always allowed.
- So the stones reachable with at most `k` hops are exactly the indexes `0..end_k`, for some `end_k`. There are never holes.
- And `end_{k+1}` is the biggest value of `i + a[i]` over the indexes `i` in `0..end_k` (capped at the last stone).

Observations:

- **We never need to know which route we used.** Only how far the current number of hops can reach.
- **The blocks only grow to the right.** So a single walk from left to right sees every block in order.
- **If a block does not grow, the river is closed.** If the biggest `i + a[i]` in `0..end_k` is still `end_k`, no number of extra hops helps: print -1.

**A wrong turn first.** The greedy that most people try first: "from each stone, hop as far as that stone allows". It feels right, since we want few hops, so each hop should be long. On Example 1 it hops from index 0 to index 2, finds a 0 there, and gives up with -1. **But this gives the wrong answer!** The answer is 3. A shorter counter-example: `a = 2 3 0 0 1` (5 stones). Hopping as far as possible lands on index 2 (a 0), while 0 → 1 → 4 takes 2 hops. **Lesson: a long hop is good only if the stone it lands on is good. The greedy must judge a hop by where it lets you go next, not by how long it is.**

**A second wrong turn.** A better attempt: "from the current stone, hop to the stone in reach with the biggest number". Now we look one step ahead, which sounds like the fix. On Example 3, from index 0 the stones in reach are index 1 (number 1) and index 2 (number 1). They tie; the rule takes the first, index 1. From index 1 it can only reach index 2, and from there index 3: 3 hops. **But this gives the wrong answer!** 0 → 2 → 3 uses 2 hops. The number on a stone says how far it throws **from where it stands**, so the right score is `j + a[j]`, not `a[j]`. On a tie in `a[j]` the later stone always wins by 1. **Lesson: compare choices by the thing you actually care about. Here that is the farthest index the next hop can reach.**

> **Note:** Both wrong greedies "look reasonable" and pass many random tests. That is why the lesson says: before trusting a greedy, build a tiny case that attacks its weak spot. For "hop as far as possible", put a 0 right where the long hop lands. For "biggest number", make 2 numbers equal.

### Brute force

The safe way treats the stones as a graph: each hop is an edge of length 1. The fewest hops is a shortest path, and a **breadth-first search** finds it. Or, equally simple, walk the stones from left to right and relax every hop:

```
best[0] = 0, every other best[j] = infinity
for i = 0 .. n - 2:
    if best[i] is infinity: skip
    for j = i + 1 .. min(n - 1, i + a[i]):
        best[j] = min(best[j], best[i] + 1)
print best[n - 1], or -1 if it is infinity
```

It is correct because every route moves to the right, so when we reach stone `i` in the loop, every route into `i` has already been relaxed and `best[i]` is final.

How slow is it? Each stone tries up to `a[i]` hops. When the numbers are small that is fine, but they go up to 10^6. In our largest slow test, 1.3 · 10^5 stones each throw across half the river or more, and the inner loop runs about **7.7 · 10^9** times. The C++ version takes several seconds against a 1 second limit. A breadth-first search with a queue has the same problem: it looks at the same stones from many different starting stones.

Where is the waste? Look at the inner loop: stone `i` lowers `best[j]` for a whole block of `j`. But the stones of one layer all have the same `best`. Writing the same value into a block again and again is exactly what the layers idea avoids: we only need the block's **right end**.

### Optimal

Walk the stones once and keep 3 numbers:

- `jumps`: the hops used so far.
- `end`: the last index of the block that `jumps` hops can reach.
- `far`: the biggest `i + a[i]` over every index seen so far, the end of the next block.

At each index `i` (from 0 to `n - 2`):

1. Update `far = max(far, i + a[i])`.
2. If `i == end`, we have seen the whole current block, so we know where the next block ends. If `far <= i`, nothing moves past `i`: print -1. Otherwise take 1 more hop: `jumps += 1`, `end = far`. If `end >= n - 1`, the far bank is in the new block: stop.

Why stop the loop at `n - 2`? Because the last stone's number does not matter, and because we must not count a hop **from** the last stone. That detail is exactly the bug in one of our wrong solutions.

Let's run Example 1, `a = 2 3 0 1 4 0 0 1`:

| i | a[i] | i + a[i] | far | i == end? | jumps | end |
|---|---|---|---|---|---|---|
| start | - | - | 0 | - | 0 | 0 |
| 0 | 2 | 2 | 2 | yes | 1 | 2 |
| 1 | 3 | 4 | 4 | no | 1 | 2 |
| 2 | 0 | 2 | 4 | yes | 2 | 4 |
| 3 | 1 | 4 | 4 | no | 2 | 4 |
| 4 | 4 | 8 | 8 | yes | 3 | 8 |

After `i = 4`, `end = 8 ≥ 7`, so the loop stops and prints 3. Notice index 2: it is a 0, but it does not hurt, because `far` already remembers index 1's reach of 4. The greedy never "stands" on a stone; it only asks how far the whole block reaches.

Example 2, `a = 3 2 1 0 4`: at `i = 0`, `far = 3`, `i == end`, so `jumps = 1`, `end = 3`. At `i = 1`, `far = 3`; at `i = 2`, `far = 3`; at `i = 3`, `far = max(3, 3 + 0) = 3` and `i == end`. Now `far <= i`: print -1.

Example 3, `a = 2 1 1 0`: at `i = 0`, `far = 2`, `jumps = 1`, `end = 2`. At `i = 1`, `far = max(2, 2) = 2`. At `i = 2`, `far = max(2, 3) = 3`, `i == end`, `jumps = 2`, `end = 3 ≥ 3`: print 2. Index 1 and index 2 had the same number, but `far` took index 2's reach because it used `i + a[i]`.

**The second wrong greedy, repaired.** Change 1 thing in it: from the current stone, hop to the stone `j` in reach with the biggest `j + a[j]`, and if the far bank is already in reach, hop there. This version is correct, and it counts the same hops as the layer walk. On Example 1, from index 0 the candidates are index 1 (reach 4) and index 2 (reach 2), so it hops to index 1. From index 1 the candidates are indexes 2, 3 and 4 with reaches 2, 4 and 8, so it hops to index 4, and from index 4 the far bank is in reach: 3 hops. Why use the layer walk then? Because this version scans the stones in reach after every hop, and if it scans from `i + 1` each time it can look at the same stones again and again. The layer walk looks at every stone exactly once. Both are the same idea: **the best next stone is the one that opens the most river.**

**Why is it correct? The "stays ahead" argument.** Let `end_k` be the value of `end` after the greedy has counted `k` hops. Claim: **every stone that some route reaches in `k` hops has index at most `end_k`, and every index from 0 to `end_k` can be reached in at most `k` hops.**

- For `k = 0` it is true: only index 0, and `end_0 = 0`.
- Suppose it is true for `k`. Take any route with `k + 1` hops. Its `k`-th stone has some index `i ≤ end_k` (by the claim for `k`), so its last hop lands at most at `i + a[i] ≤ far`, and `far` at that moment is exactly `end_{k+1}`. So no route with `k + 1` hops gets past `end_{k+1}`. The greedy **stays ahead** of every route.
- In the other direction, the index `i` that gave `far` is reachable in at most `k` hops, and from it every index up to `i + a[i]` is 1 hop away. So every index up to `end_{k+1}` is reachable in at most `k + 1` hops.

So the first `k` with `end_k ≥ n - 1` is exactly the fewest hops: with fewer hops no route reaches the far bank, and with `k` hops some route does. And if the block stops growing (`far <= i` at `i == end`), then by the claim no route ever passes `i`, so -1 is right.

**A picture that helps.** Think of the layers of a breadth-first search drawn on the river. In a general graph the layers are scattered sets and you need a queue to hold them. Here every layer is a solid block, so the whole queue shrinks to 2 numbers: where the current block ends (`end`) and where the next one ends (`far`). The greedy is a breadth-first search without a queue.

**C++.**

```cpp
long long jumps = 0, end = 0, far = 0;
for (int i = 0; i < n - 1; i++) {
    far = max(far, i + a[i]);
    if (i == end) {
        if (far <= i) { cout << -1 << '\n'; return 0; }
        jumps++;
        end = far;
        if (end >= n - 1) break;
    }
}
cout << jumps << '\n';
```

Before this loop the program prints 0 and stops when `n == 1`. `a` is a `vector<long long>`, so `i + a[i]` is computed in 64 bits. The name `end` is fine inside `main`; we never name our own function `end`.

**Java.**

```java
long jumps = 0, end = 0, far = 0;
for (int i = 0; i < n - 1; i++) {
    far = Math.max(far, i + a[i]);
    if (i == end) {
        if (far <= i) { System.out.println(-1); return; }
        jumps++;
        end = far;
        if (end >= n - 1) break;
    }
}
System.out.println(jumps);
```

`a` is a `long[]`, so `i + a[i]` is a `long`, and `i == end` compares an `int` with a `long`, which Java widens safely.

**Complexity boxes.** The relaxation is `O(n · max a)`. Can a sort help? No: the stones must stay in river order. Can we skip stones? No: any stone might carry the big number that opens the river, so we must read all of them. `O(n)` is the best possible, and the layer walk reaches it.

## Writing The Solution

Sanity checks before writing:

- Is `n = 1` handled first, printing 0?
- Does the loop run `i` from 0 to `n - 2`, not to `n - 1`?
- Is `far` updated **before** the `i == end` check, so the current stone's reach counts?
- Is the dead-end test `far <= i`, checked only when `i == end`?
- Do we stop as soon as `end >= n - 1`?
- Is `i + a[i]` safe from overflow? Here it is at most about 1.2 · 10^6, so even `int` works, but 64 bits costs nothing.

**The off-by-one in one picture.** Take `a = 1 1 1 1 1`. Every block ends exactly on the next stone: `end` goes 0, 1, 2, 3, 4, and the answer is 4. If the loop ran to `i = n - 1 = 4` without the `break`, then at `i = 4` we would have `i == end` again and add a 5th hop, a hop **from** the far bank. The `break` on `end >= n - 1` and the bound `n - 1` each prevent it; our Java wrong solution has neither and prints 5.

**A tiny stress test.** Generate random arrays with `n` from 1 to 8 and numbers from 0 to 3 (many zeros, many dead ends), compare the layer walk with the relaxation above, and stop at the first difference. Both wrong greedies fail within a few dozen tries, and the off-by-one fails on the first array whose last block ends exactly on the last stone.

[[code-tabs]]

The C++, Java and Python versions are the same loop line by line. The C version computes `i + a[i]` in `long long` and updates `far` with an `if`. The JavaScript version wraps the loop in a small `solve()` function so it can `return -1` early; its numbers are plain `Number`s, which are exact far beyond these values.

## Testing / Reflection

Let's run the code on Sample 1 and watch `far`, `end` and `jumps` move.

[[visual:far-bank-dry-run]]

The farthest reach goes 2, 4, 4, 4, 8. The walk adds a hop at indexes 0, 2 and 4, the ends of the blocks `{0}`, `{1, 2}` and `{3, 4}`, and after the 3rd hop the block reaches index 8, past the far bank at index 7.

**Time complexity:** `O(n)`. Each stone is looked at once, with 1 `max` and 1 comparison. For 2 · 10^5 stones that is well under a million steps, against about 7.7 · 10^9 for the relaxation on our largest slow test.

**Space complexity:** `O(1)` beyond the input: 3 numbers. You could even read the numbers one at a time and never store them.

Interesting observations:

- **Contiguous layers turn a search into a sweep.** The general tool is breadth-first search; the special shape of this graph (every stone reaches a solid block) lets 2 numbers replace the queue.
- **Judge a choice by what it makes possible next.** Both wrong greedies scored a hop by something local (its length, or the number on the landing stone); the right score is the farthest index reachable after it.
- **A 0 is harmless unless it is a wall.** Zeros only matter when every stone of a block reaches no farther than a 0.
- **The answer -1 is decided by the same walk.** No separate "can we reach?" pass is needed: a block that does not grow is the proof.
- **"Stays ahead" is the natural proof for step-by-step greedies.** After every hop, the greedy's frontier is at least as far as any route's.

How we tested it:

- The breadth-first search brute force checked every small test.
- `n = 1` (with 0 and with a number), `n = 2` with a 0 first, and stuck-at-the-start cases check the edges.
- All ones and "exact" endings put a block end exactly on the last stone: they catch counting 1 hop too many.
- The pattern `2 3 0 0` repeated sends a far-as-possible hop onto a 0 every time.
- The pattern `2 1 1` repeated makes 2 stones in reach tie on their number: it catches choosing by `a[j]`.
- A wall of zeros in the middle, and a single 0 that a line of ones cannot pass, give -1 on large inputs.
- 1.3 · 10^5 stones that each throw across most of the river catch the relaxation by time.

Common mistakes:

- Hopping as far as possible from each stone.
- Choosing the next stone by `a[j]` instead of `j + a[j]`.
- Running the loop to the last stone and counting a hop from it.
- Forgetting `n = 1` (answer 0) or printing a count when the river is closed.
- Updating `far` after the `i == end` check, which loses the reach of the stone that ends the block.
- Reading the number as the exact hop length, so only `i + a[i]` is reachable from `i`. The statement allows every shorter hop too, and without them the layers are not solid blocks and the whole idea breaks.

Related problems in this chapter: `stepping-stones-reach-end` (the same stones, but only "can we reach the end?"), `most-shows-one-hall` (another greedy proved by "stays ahead": the earliest-finishing choice keeps you ahead of any schedule) and `two-centre-exam-allotment` (a greedy proved by an exchange argument instead).

Interview follow-ups:

- **Can you print 1 route with the fewest hops?** When `end` moves to `far`, also remember which index gave that `far`. Those indexes, plus the first and last stone, form a route.
- **What if hops can go backward too, up to `a[i]` stones either way?** The layers are no longer one-sided blocks, so use a real breadth-first search, with a trick to skip stones already visited (for example a "next unvisited" pointer array) to keep it fast.
- **What if each hop has a cost equal to its length, and we want the cheapest route?** Then the count of hops is not the goal, and the layer trick no longer applies; that is a shortest-path problem with weights.
- **What if Chhotu may stand on at most `k` dead-end stones?** That adds a dimension to the state, and it becomes a small dynamic programming problem.
- **What if many questions ask for different starting stones?** Precompute, for each stone, the next block end with a sparse table (binary lifting), then answer each question in `O(log n)`.

**Revision card:** keep `end` and `far`; at `i == end`, if `far <= i` print -1, else hop and set `end = far`; stop when `end ≥ n - 1`; `n = 1` → 0; `O(n)`; proof: after `k` hops the greedy's block reaches as far as any `k`-hop route.

**When every choice reaches a solid block, count layers with 2 numbers: where this layer ends and how far the next one can reach.**
