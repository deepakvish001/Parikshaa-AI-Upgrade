## Problem

**There are `c[k]` plates of kind `k`. Fill a row from left to right: at each spot put the kind with the most plates left, among the kinds that are not the one just placed; on a tie, the smaller kind number. Print the row, or `-1` if no row without two equal neighbours exists.**

```text
Input                 Output
3                     1 2 1 3 1 2 3
3 2 2
```

Kind 1 has the most plates and goes first. At spot 2 kind 1 still has the most, but it was just placed, so kind 2 goes (tied with kind 3, smaller number). Kind 1 comes back at spot 3, and so on.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** "Rearrange so that no two neighbours are equal" is a common interview question, and it usually says "print any valid answer". Here the statement fixes the rule, so there is exactly one right output. Ask early whether any answer is accepted; it changes how carefully you must break ties.

Let's break the statement into its **key parts**:

- We place **all** plates, `S = c[1] + ... + c[n]` of them, one spot at a time from the left.
- At each spot the **allowed** kinds are those with plates left, **except** the kind just placed.
- Among them we take the one with the **most plates left**, and on a tie the **smaller number**.
- If a good row is impossible, print `-1`. The statement promises that the rule only gets stuck when that is the case.
- `n` and `S` are up to `100000`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> arrangeRow(const vector<int>& c);  // the row, or empty if impossible
```

We do not know the method yet, but we know what goes in and what comes out.

### Questions about the input

- Can a kind have only one plate? **Yes.** Every kind has at least one.
- Can there be only one kind? **Yes.** Then a good row exists only if it has exactly one plate.
- Can one kind have most of the plates? **Yes**, and that is where `-1` comes from.

### Questions about the output

- How long is the row? **`S` numbers**, every plate.
- Can there be several good rows? **Yes**, many. But the rule picks exactly one.
- When is the answer `-1`? **When no good row exists at all.**

### Questions about the speed

- How many spots? **`S`**, up to `100000`.
- Can we scan all kinds at each spot? **No.** With `50000` kinds that is `5 · 10^9` checks.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
c = 3 2 2   ->  1 2 1 3 1 2 3
```

**Why this example?** It is the first sample. The biggest kind has to wait one turn at spot 2, and then the tie between kinds 2 and 3 is broken by the number. It is short enough to follow by hand.

```text
c = 1 4 1   ->  -1
```

**Why this example?** It is the second sample. Kind 2 has 4 plates out of 6. Four plates need three gaps between them, and only two other plates exist to fill those gaps. The rule gets stuck, and so would any other method.

```text
c = 3 2   ->  1 2 1 2 1
```

**Why this example?** 5 plates, and kind 1 has 3 of them, more than half. Yet `1 2 1 2 1` is a good row: kind 1 takes the two ends and the middle. It shows that "more than half" is not always impossible when the total is odd.

### When is a good row possible?

Let the biggest kind have `m` plates, and let `S` be the total. Between two neighbouring plates of that kind there must be at least one other plate. With `m` plates there are `m - 1` gaps, so we need at least `m - 1` other plates:

```text
S - m >= m - 1     which means     m <= (S + 1) / 2
```

So if `m > (S + 1) / 2`, the answer is `-1`. For `c = 1 4 1`, `m = 4` and `(6 + 1) / 2 = 3` (integer division): impossible. For `c = 3 2`, `m = 3` and `(5 + 1) / 2 = 3`: possible.

The other direction is also true: if `m ≤ (S + 1) / 2`, a good row exists, and our rule finds one. We will see why below. The statement promises it, and we checked it with a full search on thousands of small cases.

Some observations:

- The rule is greedy: it always uses the kind that is most "in danger" of being left with too many plates.
- At each spot, at most **two** kinds matter: the best kind overall, and, if that one was just placed, the second best.
- The plates-left counts only go down, by one at a time, for one kind per spot.
- We need, again and again, "the kind with the most plates left, smaller number first": the top of a max-heap.

### Brute force

The most direct idea: follow the rule. At each spot, scan all kinds and keep the best allowed one.

```python
for _ in range(total):
    best = -1
    for k in range(n):
        if k != prev and left[k] > 0 and (best < 0 or left[k] > left[best]):
            best = k
    if best < 0:
        row = None
        break
    row.append(best + 1)
    left[best] -= 1
    prev = best
```

The strict `>` keeps the first kind found on a tie, which is the smaller number, because we scan from kind 1 upward.

Let's run it on the first sample. Plates left `3 2 2`. Spot 1: best is kind 1. Left `2 2 2`, last = 1. Spot 2: kind 1 is not allowed; kinds 2 and 3 tie at 2, kind 2 wins. Left `2 1 2`. Spot 3: kind 1 with 2. Left `1 1 2`. Spot 4: kind 3 with 2. Left `1 1 1`. Spots 5, 6, 7: kinds 1, 2, 3. The row is `1 2 1 3 1 2 3`. Correct.

It is correct but scans `n` kinds for each of `S` spots: with `50000` kinds of 2 plates each, `100000 · 50000 = 5 · 10^9` checks. Too slow.

### Optimal

Put the kinds in a **max-heap** ordered by (plates left, then smaller number first). For each spot:

1. Pop the top kind `k`.
2. If `k` is the kind just placed, it may not go here. If the heap is now empty, no other kind is left: print `-1`. Otherwise **hold `k` back**: pop the next kind, use that one instead, and push `k` back unchanged.
3. Place the kind. If it still has plates, push it back with one plate fewer.

```python
def arrange(c):
    heap = [(-c[k], k) for k in range(len(c))]
    heapq.heapify(heap)
    row = []
    prev = -1
    while heap:
        negleft, k = heapq.heappop(heap)
        if k == prev:
            if not heap:
                return None
            second = heapq.heappop(heap)
            heapq.heappush(heap, (negleft, k))
            negleft, k = second
        row.append(k + 1)
        if negleft + 1 < 0:
            heapq.heappush(heap, (negleft + 1, k))
        prev = k
    return row
```

In Python we store `(-left, k)`: the smallest tuple is then the one with the most plates left, and on a tie the smaller `k`. Exactly the rule.

Why is "pop the second best" right? The best allowed kind is the best kind if that one is allowed, and the second best if not. Nothing below the second can beat it.

Let's run it by hand on the first sample, from index 0. Kinds are numbered from 0 in the code:

```text
spot  heap before (left, kind)       top     held back?          placed   pushed back
1     (3,0) (2,1) (2,2)              (3,0)   no                  1        (2,0)
2     (2,0) (2,1) (2,2)              (2,0)   yes: use (2,1)      2        (2,0), (1,1)
3     (2,0) (2,2) (1,1)              (2,0)   no                  1        (1,0)
4     (2,2) (1,0) (1,1)              (2,2)   no                  3        (1,2)
5     (1,0) (1,1) (1,2)              (1,0)   no                  1        -
6     (1,1) (1,2)                    (1,1)   no                  2        -
7     (1,2)                          (1,2)   no                  3        -
```

The row is `1 2 1 3 1 2 3`. At spot 2 kind 0 is on top but was just placed, so it is held back and kind 1 goes in its place. At spot 5 kind 0 runs out and is not pushed back.

Now the second sample, `c = 1 4 1`. Spot 1: kind 2 (index 1) with 4 goes, back with 3. Spot 2: kind 2 is held back; kind 1 goes. Spot 3: kind 2 goes, back with 2. Spot 4: held back; kind 3 goes. Spot 5: kind 2 goes, back with 1. Spot 6: kind 2 is on top, it was just placed, and the heap is empty: stuck, print `-1`. That matches the count: `4 > (6 + 1) / 2 = 3`.

> **Note:** "Hold back the top for one turn" is a small pattern worth naming. The item you cannot use **now** is not thrown away; it goes back into the heap and is usually used at the very next step. Forgetting to push it back loses it.

### Why the rule never gets stuck when a good row exists

Call the state **safe** if the plates left can still be laid out given the kind just placed. With `R` plates left, the state is safe when every kind has at most `(R + 1) / 2` plates, and the kind just placed has at most `R / 2` (it cannot take the first of the `R` spots, so it gets at most every other spot after that).

Take a safe state and let the rule place one plate:

- If the biggest allowed kind has the most plates of all, placing it lowers the largest count, and every kind stays within the bound for `R - 1`.
- If the kind just placed is the biggest, the rule places another kind. The just-placed kind is now allowed again and has at most `R / 2 = ((R - 1) + 1) / 2` plates, which is exactly the bound for `R - 1` plates.

In both cases the new state is safe, so the rule can always find an allowed kind, and it never gets stuck. And when `m > (S + 1) / 2` at the start, the first state is not safe, so no row exists and the rule gets stuck somewhere. This is the reason behind the promise in the statement.

### Wrong turns

A first wrong turn is checking possibility with `m > S / 2`. It looks the same as "more than half", but for an odd `S` it is off by one. On `c = 3 2` it prints `-1`, though `1 2 1 2 1` is good. Even `c = 1`, a single plate, gets `-1`. **Lesson: test a bound on the smallest odd case before you trust it.**

A second wrong turn is holding back the top kind but not pushing it back. On the first sample, at spot 2, kind 1 is popped, kind 2 is used, and kind 1 is gone for good. The row ends after `1 2 3 2 3`, only five plates. **Lesson: a value you pop but do not use must go back into the heap.**

A third wrong turn is breaking ties the other way, larger number first. The row is still good, `1 3 2 1 3 2 1` on the first sample, but it is not the row the rule makes. **Lesson: when the output is fixed by a rule, every tie rule is part of the answer.**

A fourth wrong turn is speed: scanning all kinds for each spot, `O(S · n)`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the heap ordered by plates left (more first), then by kind number (smaller first)? Yes.
- When the top is the kind just placed, do we check for an empty heap **before** popping the second? Yes.
- Is the held-back kind pushed back **unchanged**? Yes.
- Is the placed kind pushed back with one plate fewer, and only if it still has plates? Yes.
- Is `prev` updated after each spot? Yes.

A few notes on the languages:

- **C++**: `priority_queue<pair<int, int>>` with `(left, -kind)`: the default max-heap compares `left` first, then `-kind`, so the smaller kind wins a tie.
- **Java**: a `PriorityQueue<Integer>` of kinds with a comparator that reads `left[]`. This is safe only because we change `left[k]` **while `k` is out of the heap**; changing a key while the item sits inside a heap breaks the heap.
- **Python**: tuples `(-left, kind)` in `heapq`.
- **C**: a heap of kinds over an array, with one `better(x, y)` function and the same "change only while outside" rule.
- **JavaScript**: the same array heap. Build the output with `join` once; printing number by number is slow.

[[code-tabs]]

Every version does the same three things per spot: take the best, hold it back if it was just used, place and push back.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each spot takes the kind with the most plates left, and once, at spot 2, the best kind has to wait.

[[visual:counter-row-dry-run]]

### What is the time complexity?

Building the heap costs `O(n)`. Each of the `S` spots does at most two pops and two pushes on a heap of at most `n` kinds: `O(log n)` each. So the time complexity is **O(n + S log n)**.

| method | per spot | anti test: `50000` kinds, `100000` plates |
|---|---|---|
| scan every kind | `O(n)` | `5 · 10^9` checks: TLE |
| max-heap with hold-back | `O(log n)` | about `100000 · 16 · 4 = 6.4 · 10^6` steps |

### What is the space complexity?

The heap holds at most `n` kinds and the row holds `S` numbers: **O(n + S)**.

### A shortcut for the `-1` case

Since we know the exact condition, we could check `max(c) > (S + 1) / 2` first and print `-1` at once, without running the heap at all. Both ways give the same answer. Our code lets the rule find out by itself, because the rule must be run anyway when the answer is not `-1`, and one code path is one less place for a bug. If you add the check, use `(S + 1) / 2`, not `S / 2`.

### The kind that must wait

How often does the hold-back happen? Only when the kind just placed is still the biggest. In a row like `1 2 1 2 1` it happens at every second spot. In the first sample it happens once. When it happens, the second-best kind is used, and the held-back kind is usually placed at the very next spot: it is allowed again, and no other kind has grown. So the biggest kind tends to take every other spot, exactly as the bound says it must when it is large.

### A longer hand run

Let's try `c = 1 1 1 4`: seven plates, and kind 4 has 4 of them, exactly `(7 + 1) / 2`. It must take spots 1, 3, 5 and 7.

```text
spot  best (left, kind)   held back?        placed   left after
1     (4,4)               no                4        1 1 1 3
2     (3,4)               yes: (1,1)        1        0 1 1 3
3     (3,4)               no                4        0 1 1 2
4     (2,4)               yes: (1,2)        2        0 0 1 2
5     (2,4)               no                4        0 0 1 1
6     (1,3) and (1,4)     -                 3        0 0 0 1
7     (1,4)               no                4        0 0 0 0
```

At spot 6 kinds 3 and 4 tie at 1 plate. Kind 4 was just placed, so it is not allowed anyway, and kind 3 goes. At spot 7, only kind 4 is left, and it was not just placed: the row finishes `4 1 4 2 4 3 4`. The tight case works with no room to spare.

### Counting the hold-backs

Here is a small fact that helps when you debug. Every hold-back costs two extra heap steps, one pop and one push, and nothing else. So if your program is slow, it is not because of hold-backs: even when the biggest kind waits at every second spot, the work is at most about four heap steps per plate. And if your output is too short, a hold-back is the first place to look, because it is the only place where a kind is taken out of the heap without being placed. Print the heap size before and after each spot: it must never drop by more than one per spot, and it drops by one only when a kind runs out of plates.

### Reading the code once more

Read the loop as three sentences. "Take the kind with the most plates left." "If it was just used, let it wait one turn and take the next best." "Put one plate down, and put the kind back if it has more." The first sentence is the heap. The second is the only new idea in this problem. The third is the usual "push back with the new key" from every greedy-with-heap problem in this chapter.

### Where this shows up for real

The same "keep equal things apart" rule appears in many places. A school timetable should not put two periods of the same subject back to back. A music app's shuffle tries not to play two songs by the same singer in a row. A factory line that paints cars in a few colours wants to mix them so that no two neighbours share a colour, because the paint team needs a moment between cars of one colour. A cricket coach setting the bowling order does not let one bowler bowl two overs in a row; that is exactly our rule with "overs left" as the plates. In each case the first question is the bound, "is one kind too common?", and the second is a simple greedy that always serves the most common kind it is allowed to.

### Why the biggest kind, and not any allowed kind?

It is tempting to think any allowed kind would do, as long as we never repeat. It does not. Take `c = 2 1 2`, five plates. A careless rule that takes the **smallest number** allowed goes `1 2 1 3`, and then only kind 3 is left, with one plate, right after kind 3: stuck, although a good row exists: `1 3 1 2 3`. Taking the biggest kind first keeps the most dangerous kind under control: the kind with the most plates is the one that can run out of partners. Every time we skip it without need, we make its problem worse.

### Interesting observations

- The rule uses the biggest kind as often as it is allowed to. That is exactly what keeps the biggest kind under the bound as the row grows.
- If every kind has one plate, the row is `1 2 3 ... n`: every tie is broken by the number.
- If two kinds have `x` plates each and nothing else, the row alternates `1 2 1 2 ...`.
- When the answer is `-1`, the rule gets stuck with only the biggest kind left, never earlier.
- The row's first plate is always the biggest kind, smallest number among ties.
- The output is always a good row when it is not `-1`: the hold-back step makes sure no kind follows itself.

### How to test your own code

Before you submit, try these small cases by hand:

- `3 2 2`: must print `1 2 1 3 1 2 3`. Larger numbers on ties print `1 3 2 1 3 2 1`.
- `1 4 1`: must print `-1`.
- `3 2`: must print `1 2 1 2 1`. The `S / 2` check prints `-1`.
- `1`: must print `1`. One plate is always fine.
- `2`: must print `-1`.
- `1 1 1 4`: must print `4 1 4 2 4 3 4`.

Then compare with the brute force on a few hundred random tests with up to 8 kinds and up to 30 plates, including tests where one kind has exactly `(S + 1) / 2` plates and one more than that. A checker that only tests "no two neighbours are equal" is not enough here: it would accept the wrong tie order.

### How our anti tests are built

One anti test has `50000` kinds of 2 plates each: every spot of the scan solution looks at about `50000` kinds, `5 · 10^9` checks. Another has `40000` kinds where one kind has exactly half the plates, so the hold-back happens at almost every second spot, and a lost held-back kind breaks the row. Two more use two and three kinds with odd and even totals around the `(S + 1) / 2` bound, which catch the `S / 2` check.

### Common mistakes

Nearly every bug in this problem is in the hold-back step or in the bound. The heap itself is the same as in every other problem of this chapter.

- Checking possibility with `S / 2` instead of `(S + 1) / 2`.
- Holding back the top kind but forgetting to push it back.
- Popping the second kind without checking that the heap is not empty.
- Pushing back the placed kind even when it has no plates left, so a kind with 0 plates gets placed later.
- In Java, changing `left[k]` while `k` is still inside the `PriorityQueue`.
- Breaking ties by the larger number, or not at all.
- Scanning every kind for every spot.

### Edge cases our tests check

One plate; one kind with two plates; two kinds with one plate each; the largest count alone (impossible); odd totals where one kind fills `(S + 1) / 2` spots; even totals with two equal kinds; all kinds tied; the biggest kind not being kind 1; one plate too many (impossible); `100000` kinds of one plate; `50000` kinds of two plates; and two kinds of `50000` plates each.

### Interview follow-ups

- "Any good row is accepted." Then the same code works, and ties can be broken any way; the hard part is only the hold-back and the bound.
- "No kind may appear twice within any `d` neighbouring spots" (not just 2). Hold back the last `d - 1` kinds in a small queue, and push each one back to the heap when it becomes allowed again. This is the same idea with a longer wait.
- "Give the lexicographically smallest good row." Different rule: at each spot try kinds from the smallest number and check with the bound whether the rest can still be finished. With few kinds that is fast; say how the check works.
- "Count how many good rows exist." That is a counting problem with combinatorics or DP, not a heap problem; say so.
- "The plates arrive one by one and must be placed at once." Then a greedy that sees only the past can fail; ask whether the counts are known in advance.

**Reflection: to keep equal items apart, always place the item you have most of, and when it was just used, let it wait exactly one turn and push it back. The bound `(S + 1) / 2` tells you in one line whether it can work at all.**
