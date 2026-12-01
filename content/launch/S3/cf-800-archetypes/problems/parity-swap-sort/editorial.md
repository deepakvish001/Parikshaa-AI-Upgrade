## Problem

**For each of `t` rows of weights, decide whether swaps of 2 neighbours whose sum is odd can sort the row from lightest to heaviest. Print YES or NO; any letter case is accepted.**

```
Input:
4
5
1 4 3 6 5
3
7 5 2
4
2 4 6 8
3
6 4 9

Output:
YES
NO
YES
NO
```

In `1 4 3 6 5`, swap `4` and `3` (sum 7), then `6` and `5` (sum 11), and the row is `1 3 4 5 6`. In `7 5 2`, the weights `7` and `5` are both odd, so they can never swap, and `7` stays in front of `5` forever. `2 4 6 8` is already sorted, so 0 swaps are enough. In `6 4 9`, the even weights `6` and `4` are stuck in the wrong order.

## Understand The Problem

In our own words: we have a row of numbers. A move picks 2 numbers standing side by side, 1 even and 1 odd, and swaps them. We may make as many moves as we like, also none. Can the row become non-decreasing?

The phrases that matter:

- **"2 weights standing next to each other".** Only neighbours swap, never 2 weights far apart. This 1 word, neighbours, is the difference between this problem and an easier one. We will meet that easier one as a wrong turn.
- **"the sum of the 2 weights is odd".** A sum is odd exactly when 1 number is even and the other is odd. So the rule really says: only an even weight and an odd weight may swap. 2 even weights never swap with each other, and 2 odd weights never do.
- **"non-decreasing", "equal weights may stand in any order".** The goal is `a_1 ≤ a_2 ≤ ... ≤ a_n`. Equal weights next to each other are fine. Keep this in mind: a careless check with `<` instead of `≤` turns `2 2` into a NO.
- **"possibly none".** A row that is already sorted is a YES, even if no move is possible at all, as in `2 4 6 8`.
- **"`t` rows" and "the sum of `n` is at most 10^5".** All rows together have at most 10^5 weights. We can read each weight a few times, but we cannot search through orders.

The budget: a row of `n` weights has up to `n!` orders. For `n = 8` that is already 40320, and for `n = 20` it is more than 10^18. Searching the reachable orders is only a tool for checking small rows. We need a rule that reads the row once.

This chapter sorts easy problems into families. This one is a **parity** problem of a special kind: a move is allowed or not depending on odd and even. In such problems the first question is not "what can a move do", but "what can a move never do".

> **Note:** The first question to ask when moves are limited by parity: what stays the same, whatever moves we make? Such a fixed fact is called an **invariant**. If the goal breaks the invariant, the answer is NO, and no search is needed.

## Coming Up With The Solution

**The first question to ask:** what does a move never change?

A move swaps an even weight with an odd weight. Look only at the even weights, and forget the odd ones. Before the move, the even weights stand in some order from left to right. The move takes 1 even weight and moves it 1 place, past 1 odd weight. It does not pass any other even weight. So the order of the even weights, read from left to right, is the same after the move. The same holds for the odd weights.

So we have an invariant: **the even weights keep their left-to-right order forever, and so do the odd weights.** We test it on small cases by hand.

**Example 1:** `1 4 3 6 5` → YES.

**Why this example?** It is the first sample, and it shows what moves can do. The even weights are `4 6`, in order. The odd weights are `1 3 5`, in order. The row is not sorted, but each kind is. 2 moves fix it: swap `4 3` to get `1 3 4 6 5`, then swap `6 5` to get `1 3 4 5 6`. Each move put an even weight and an odd weight in the right order, and never touched the order inside 1 kind.

**Example 2:** `7 5 2` → NO.

**Why this example?** The odd weights are `7 5`, in the wrong order. By the invariant, `7` stays in front of `5` forever. The sorted row `2 5 7` has `5` in front of `7`. So the sorted row is out of reach. Notice that we did not try any moves; the invariant alone answered.

**Example 3:** `3 2 1` → NO.

**Why this example?** This is the trap. Every pair of neighbours here is allowed to swap: `3 2` has sum 5, `2 1` has sum 3. So it feels like the row can be sorted. But the odd weights are `3 1`, in the wrong order, with the even `2` between them. Let us check by hand. From `3 2 1` we can reach `2 3 1` or `3 1 2`. From `2 3 1`, the pair `3 1` is 2 odd weights, so the only move goes back. From `3 1 2`, the same. So only 3 orders are reachable: `3 2 1`, `2 3 1` and `3 1 2`. In all of them `3` is in front of `1`. The answer is NO, as the invariant says.

**Example 4:** `2 2 1` → YES.

**Why this example?** Equal weights. The even weights are `2 2`, which is non-decreasing, because equal is allowed. Move `1` to the front: `2 1 2`, then `1 2 2`. Sorted. A check that demands each kind to be strictly increasing would say NO here.

**Example 5:** `4 2` → NO, and `9` → YES.

**Why this example?** `4 2` has only even weights, so no move is possible at all, and it is not sorted. A single weight is always sorted.

**The guess:** the answer is YES exactly when the even weights, read from left to right, are non-decreasing, and the odd weights, read from left to right, are non-decreasing.

Every example agrees. But again: examples are not a proof. We have shown 1 direction already (if a kind is out of order, the answer is NO). The other direction, "if both kinds are in order, the row can really be sorted", is not obvious. Maybe some even weight is blocked and cannot get past something? We must prove it.

**The tempting wrong turn.** Many people try a shortcut: "a move can fix any 2 neighbours of different kinds, so the only real problem is 2 neighbours of the same kind in the wrong order". That program looks at each pair of neighbours, and says NO only when 2 neighbours have the same kind and the left one is heavier. It passes all 3 samples. **But this gives the wrong answer!** On `3 2 1` it sees only the pairs `3 2` and `2 1`, both of different kinds, and says YES. The 2 odd weights `3` and `1` are in the wrong order, but they are not neighbours, so the check never compares them. The invariant is about the whole kind, not only about neighbours.

### Brute force

Search all orders reachable from the start, with a queue, the way we explore a maze. From each order, try every pair of neighbours whose sum is odd and swap them. If the sorted order shows up, answer YES; if the search runs out, answer NO.

```
start = a; goal = sorted(a)
seen = {start}; queue = [start]
while queue not empty:
    cur = queue.pop_front()
    if cur == goal: return YES
    for i in 0 .. n-2:
        if cur[i] + cur[i+1] is odd:
            nxt = cur with positions i and i+1 swapped
            if nxt not in seen: add it to seen and queue
return NO
```

It follows the rules of the statement exactly, so it is correct. But it may visit up to `n!` orders. For `n = 8` that is fine; for `n = 15` it is over 10^12. We keep it for the stress test.

### Optimal

We prove the guess: **YES exactly when each kind is non-decreasing from left to right.**

**Proof, part 1: if 1 kind is out of order, the answer is NO.** Suppose 2 even weights `x` and `y` stand with `x` before `y` and `x > y`. A move swaps an even weight with an odd weight, so no move ever puts 1 even weight past another. So `x` stays before `y` in every reachable order. In a sorted row, every heavier weight stands after every lighter one, so `x` would have to be after `y`. The sorted row is not reachable. The same argument works for 2 odd weights.

**Proof, part 2: if both kinds are in order, the row can be sorted.** We use bubble sort and show that every swap it wants is allowed.

Bubble sort repeats 1 step: find 2 neighbours `a_i > a_{i+1}`, and swap them. Each such swap removes exactly 1 pair that is in the wrong order, and adds none, so after at most `n · (n - 1) / 2` steps no neighbours are in the wrong order, which means the row is sorted.

Now take any such step, with `a_i > a_{i+1}`. Could these 2 weights be of the same kind? Then 2 weights of 1 kind would stand in the wrong order. But the order inside each kind never changes, and at the start each kind was non-decreasing. So inside each kind, a heavier weight never stands before a lighter one. So `a_i` and `a_{i+1}` are of different kinds, their sum is odd, and the swap is allowed. Every step of bubble sort is a legal move, and bubble sort ends with a sorted row.

Both directions hold. Notice how the proof used the invariant twice: once to say NO, and once to show that bubble sort never asks for a forbidden swap.

So the algorithm is 1 pass. Keep the last even weight seen and the last odd weight seen. For each new weight, compare it with the last weight of its own kind. If it is smaller, that kind is out of order.

```
lastEven = 0; lastOdd = 0; ok = true
for x in a:
    if x is even:
        if x < lastEven: ok = false
        lastEven = x
    else:
        if x < lastOdd: ok = false
        lastOdd = x
answer YES if ok else NO
```

We start both "last" values at 0, which is less than every weight, since weights are at least 1. The cost is `O(n)` per row and `O(1)` extra memory.

**Wrong turn 2: "both kinds present means YES".** Another popular guess: "if there is at least 1 even and 1 odd weight, we can move anything anywhere, so YES; with only 1 kind, YES only if already sorted". It fails at once: `7 5 2` in sample 1 has both kinds, and the answer is NO. That rule is the right answer to a different problem, where any 2 weights with an odd sum may swap, not only neighbours. There, an odd weight can serve as a helper to exchange 2 even weights. With neighbours only, no helper can make 2 even weights pass each other. Read "next to each other" before you reuse a rule you remember.

**Wrong turn 3: strict comparison.** The right idea, but checked with `x <= lastEven` as the failure test. Then `2 2 1`, which is a YES by Example 4, becomes NO, because the second `2` is not strictly bigger than the first. The statement says "non-decreasing", and equal weights may stand in any order.

> **Note:** "Sorted" in a statement almost always means non-decreasing. Check equal values on purpose: a test like `2 2` costs nothing and catches every `<` that should be `≤`.

**C++ details.** The weights fit in `int` (at most 10^6). We never store the row: we read each weight and compare it with `lastEven` or `lastOdd` at once. Read with `cin` after `ios::sync_with_stdio(false)`, and build all answers in 1 string.

**Java details.** A small byte reader, or `StreamTokenizer`, is fast enough for 10^5 numbers. Avoid `Scanner`. Collect the answers in a `StringBuilder`. All weights are positive, so `x % 2 == 0` is a safe even test here; with negative numbers you would still be safe with `== 0`, but not with `== 1` for odd.

## Writing The Solution

A checklist from the statement, before typing:

- Do we compare each weight only with the last weight of **its own** kind, not with its neighbour?
- Is the failure test `x < last` (strict), so equal weights pass?
- Do we reset `lastEven`, `lastOdd` and `ok` for every row?
- Is every answer exactly `YES` or `NO`, 1 per line?

[[code-tabs]]

The Python version splits the row into 2 lists, the even weights and the odd weights, and checks each list, which is easy to read. The C++, Java, C and JavaScript versions do the same in 1 pass with 2 variables, without storing the lists.

## Testing / Reflection

Let us watch the code on sample 1: `1 4 3 6 5`, `7 5 2`, `2 4 6 8` and `6 4 9`.

[[visual:parity-swap-dry-run]]

For `1 4 3 6 5`, the even weights are `4 6` and the odd weights are `1 3 5`: both in order, so YES. For `7 5 2`, the odd weights `7 5` are out of order: NO. For `2 4 6 8`, there are no odd weights, and the even weights are in order: YES. For `6 4 9`, the even weights `6 4` are out of order: NO.

First, run the 3 samples. The "neighbours only" program passes all of them, so we add hand tests that break it, and the other wrong ideas:

- `3 2 1`: the odd weights `3 1` are out of order, but never neighbours. NO.
- `2 2 1`: equal even weights. YES.
- `7 5 2`: both kinds present, still NO.
- `9`: 1 weight. YES.

Then the stress test: the brute force against our solution on many short rows with weights from 1 to 6, so that both kinds and repeats come up often.

```
for i in $(seq 1 300); do
  echo "$i 20 small" | python3 gen.py > t.in
  python3 brute.py < t.in > a.out
  ./ref < t.in > b.out
  cmp -s a.out b.out || { echo "differ on seed $i"; cat t.in; break; }
done
```

All 300 rounds matched for us. The same loop with the "neighbours only" program fails in round 1, on the row `3 6 6 5 4 5`. The even weights `6 6 4` are out of order, but the `6` and the `4` are not neighbours, so the program says YES. The brute force says NO, like the invariant.

For time, the largest input matters: 10^5 weights. The C++ solution needs about 0.01 seconds, the Python solution about 0.06 seconds.

> **Note:** When a move is allowed only for some pairs, look for what the moves cannot change. An invariant gives the NO side for free. Then prove the YES side by showing a plan, here bubble sort, that only ever asks for allowed moves.

**Time complexity:** O(n) per row, O(sum of `n`) over all rows.

**Space complexity:** O(1) besides the input in the 1-pass versions; O(n) in the Python version, which builds 2 lists.

Interesting observations:

- **An invariant answers NO without any search.** The order inside each kind never changes, so a kind out of order means NO at once.
- **Bubble sort proves the YES side.** It only swaps neighbours in the wrong order, and the invariant shows such neighbours are always of different kinds.
- **Neighbours versus any pair.** The same parity rule with "any 2 weights" instead of "neighbours" has a different answer. 1 word in the statement changes the whole solution.

Common mistakes:

- Checking only pairs of neighbours of the same kind.
- Using the "any 2 weights" rule: YES whenever both kinds are present.
- Testing `x <= last` and failing on equal weights.
- Forgetting to reset the 2 "last" values between rows.

Related problems in this chapter: `odd-sum-split` (counting odd numbers decides the answer) and `sort-and-pair-heights` (sorting first, then a proof that the neighbours in sorted order are the best pairs).

Interview follow-ups:

- **What if any 2 weights with an odd sum may swap, not only neighbours?** Then the answer is YES when the row is already sorted or when both kinds are present. With both kinds, an odd weight can help 2 even weights trade places in 3 swaps, so every order is reachable.
- **What is the smallest number of moves?** A swap of 2 neighbours changes the number of pairs in the wrong order by exactly 1, so we need at least as many moves as there are such pairs. Bubble sort uses exactly that many. So the answer is the number of pairs `i < j` with `a_i > a_j`. Count them with merge sort in `O(n log n)`.
- **What if only neighbours with an even sum may swap?** Then an even weight never passes an odd one, so the pattern of kinds is fixed. Each maximal run of 1 kind can be sorted inside itself, and nothing more. Sort each run and check whether the whole row is sorted.

**When moves are limited, ask what they can never change: here each kind keeps its order, so check each kind is sorted, and prove the YES side with bubble sort.**
