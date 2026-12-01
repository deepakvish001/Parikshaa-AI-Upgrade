## Problem

**`n` houses stand on a road: house `i` at position `x[i]` with `w[i]` people. Choose one house position `p` that makes the total walk `w[1] · |x[1] − p| + ... + w[n] · |x[n] − p|` as small as possible, print the smallest such `p` and the total. `n` can be `4 · 10^4`.**

```text
Input          Output
5              7 31
2 3
9 1
4 2
15 1
7 4
```

With the point at 7, the walk is `3 · 5 + 1 · 2 + 2 · 3 + 1 · 8 + 4 · 0 = 31`, and no other house position does better.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** Problems with "minimise a total distance" often look like they need a search over all points. Before searching, ask what happens to the total when the point moves a little. Here that question gives the whole answer.

Let's break the statement into its **key parts**:

- The point must be **one of the house positions**.
- Each house counts **`w[i]` times**: every person walks.
- The cost is the **sum of distances**, not the largest distance and not squared distances.
- On a tie, print the **smallest** position.
- Print **two** numbers: the position and the total.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
long long weightedMedian(vector<long long> xs, vector<long long> ws) {
    // return the smallest position p with 2 * (people at positions <= p) >= W
}

long long totalWalk(const vector<long long>& xs, const vector<long long>& ws, long long p) {
    // return the sum of w * |x - p|
}
```

We don't know every line yet. But the first function's comment already states the rule we will prove: the best point is where the people at or before it first reach half of everybody.

### Questions about the input

- Are the houses given in position order? **No.** Any order.
- Can two houses share a position? **Yes.**
- Can a house have 0 people? **No**, `w ≥ 1`.
- How big is a position? **Up to `10^9`.**
- How many people in total? Up to `4 · 10^4 · 10^5 = 4 · 10^9`: **past `2^31`**.

### Questions about the method

- Do we need to try every house? **No**, and we will prove why.
- Does the best point depend on the exact distances, or only on the order? Surprisingly, **only on the order and the weights**. The distances matter for the total, not for the choice.
- Is sorting needed? Sorting works (`O(n log n)`). Weighted quickselect finds the point in expected `O(n)`, and that is the tool of this chapter.

### Questions about the output

- How big can the total be? One term is at most `10^5 · 10^9 = 10^14`. The whole total is at most `2 · 10^18` (we prove this below). That needs **64 bits**; it fits, because a signed 64-bit integer goes up to about `9.2 · 10^18`.
- With one house? `p` is its position and the total is **0**.

> **Note:** Check the 64-bit bound yourself, every time. Here is a short proof. Let `a` be the leftmost house and `b` the rightmost. For each person, the walk to `a` plus the walk to `b` is exactly `b − a`. So `total(a) + total(b) = W · (b − a) ≤ 4 · 10^9 · 10^9`, and the smaller of the two is at most half of that, `2 · 10^18`. The best total is at most that. In JavaScript a Number is exact only up to `2^53 ≈ 9 · 10^15`, so the total needs `BigInt` there.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
houses (x w): 1 1, 2 1, 3 1, 100 10      ->  100 294
```

**Why this example?** The house at 100 holds 10 of the 13 people. The middle house, 2, would make those 10 people walk 98 metres each: `1 + 0 + 1 + 980 = 982`. Moving the point to 100 costs the three small houses a lot, but saves the big family more. **Weights pull the point.**

```text
houses (x w): 0 5, 10 5                   ->  0 50
```

**Why this example?** Both ends give 50, and so would any point in between, if it were allowed. The statement asks for the smallest position, 0. A solution that picks the larger end prints `10 50`: the right total, the wrong position.

```text
houses (x w): 4 1, 4 1, 6 1, 6 1          ->  4 4
```

**Why this example?** Two houses share position 4 and two share 6. The left position holds exactly half of the people, so 4 and 6 tie with total 4, and we print 4. Shared positions must be counted together.

Let's take the first sample as our main example. Sort the houses by position and keep a running count of people, starting from index 0:

```text
index:      0    1    2    3    4
position:   2    4    7    9   15
people:     3    2    4    1    1      W = 11
running:    3    5    9   10   11
2 * running >= 11 ?  no  no  yes  yes  yes
```

The first position where twice the running count reaches `W` is 7. Now check every position by hand, to be sure:

```text
p = 2:  0 + 2*2 + 4*5 + 1*7 + 1*13 = 44
p = 4:  3*2 + 0 + 4*3 + 1*5 + 1*11 = 34
p = 7:  3*5 + 2*3 + 0 + 1*2 + 1*8  = 31
p = 9:  3*7 + 2*5 + 4*2 + 0 + 1*6  = 45
p = 15: 3*13 + 2*11 + 4*8 + 1*6 + 0 = 99
```

The totals go down, reach 31 at 7, and go up again. That shape is not luck; it is the key fact of this problem.

Some observations:

- **The total first falls, then rises.** There are no other local dips.
- **The minimum is where the running count of people crosses half.** At 4 only 5 of 11 people are at or before the point, at 7 already 9 of 11.
- **The gaps between houses do not change which point is best.** Move house 15 to 1000: the totals change, but 7 is still the best.

### Brute force

The first idea follows the statement: try every house position and add up the walk.

```python
best = None
for p in xs:
    total = sum(w * abs(x - p) for x, w in zip(xs, ws))
    if best is None or (total, p) < best:
        best = (total, p)
```

Comparing the pair `(total, p)` keeps the smaller total, and on a tie the smaller position. It is correct and simple. But it does `n` passes of `n` houses: `1.6 · 10^9` steps for `4 · 10^4` houses. In Python that is many minutes; even in C++ it is over a second.

Keep it as the referee for small tests.

What would be better? The complexity boxes:

- **`O(n log n)`**: sort by position, then one pass with a running count. That works, and we will see why.
- **`O(n)` expected**: quickselect, if we can say which side of a pivot holds the answer. With weights, we can.

### Optimal

**Step 1: why the weighted median is optimal.** Sort the distinct positions: `q1 < q2 < ... < qm`. Let `L(j)` be the people living at positions `≤ qj`, and `W` everybody. Move the point from `qj` to the next position `q(j+1)`, a step of `d = q(j+1) − qj` metres. Every person at or before `qj` now walks `d` metres **more**: that is `L(j)` people. Every person at or after `q(j+1)` walks `d` metres **less**: that is `W − L(j)` people. So

```text
total(q(j+1)) - total(qj) = d * (L(j) - (W - L(j))) = d * (2 * L(j) - W)
```

Read the sign:

- while `2 · L(j) < W`, the step **lowers** the total: keep moving right;
- when `2 · L(j) = W`, the step changes **nothing**: `qj` and `q(j+1)` tie;
- once `2 · L(j) > W`, every later step **raises** the total, because `L` only grows.

So the total falls, possibly stays flat for one step, then rises. The smallest best position is the **first** `qj` with `2 · L(j) ≥ W`. That is the **weighted median**. The rule never used the distances `d`, only their sign, which is why the gaps between houses do not matter.

> **Note:** The same argument works for any point on the road, not only house positions: between two houses the total is a straight line, so the best point of the whole road is also at a house. The restriction in the statement costs nothing.

**Step 2: a sorted solution.** Sort the houses by position, walk with a running count, stop at the first position where `2 · running ≥ W`. Careful with shared positions: add all houses at the same position before you test, or test only at the last house of each position. With the rule "first house where `2 · running ≥ W`" it works either way, because the position is the same for all houses at that spot. This is `O(n log n)`, and it passes.

Here it is on the shared-positions example, `4 1, 4 1, 6 1, 6 1`, `W = 4`, after sorting:

```text
house:      (4,1)  (4,1)  (6,1)  (6,1)
running:      1      2      3      4
2 * running >= 4 ?  no    yes    yes    yes
```

The first house that reaches half is the second house at 4, so the answer is 4. The test at the first house of position 4 says "no", but that does not matter: the next house has the same position and says "yes". The total at 4 is `1 · 2 + 1 · 2 = 4`, the same as at 6, and 4 is the smaller.

**Step 3: weighted quickselect.** We do not need the houses in order. We need one position, and a partition can tell us which side of a pivot it is on. Keep `acc`: the people of all houses already thrown away on the **left** (they all lie below every house still in the part). Pick a random position `v` from the part and split the part three ways by position. Add up `wLess` (people below `v`) and `wEqual` (people at `v`). Then:

```text
if 2 * (acc + wLess) >= W:            the answer is below v: keep the smaller part
elif 2 * (acc + wLess + wEqual) >= W: the answer is v
else:                                 acc += wLess + wEqual; keep the bigger part
```

Why is this right? `acc + wLess` is exactly the number of people at positions **below** `v` in the whole village, and `acc + wLess + wEqual` is the number at or below `v`. If the first already reaches half, some position below `v` reaches half too (the largest one below `v` has exactly `acc + wLess` people at or before it), so the answer is below `v`. If only the second reaches half, then `v` is the first position that reaches it: the answer. Otherwise even `v` is too early, and the answer is above it. In each case the answer stays inside the kept part, and `acc` stays equal to the people below that part.

Pseudocode:

```text
weightedMedian(xs, ws):
    W = sum of ws;  acc = 0;  lo = 0, hi = n - 1
    loop:
        v = xs[random index in lo..hi]
        three-way split of lo..hi by position (move xs and ws together)
        wLess = people in lo..lt-1;  wEqual = people in lt..gt
        if 2 * (acc + wLess) >= W:            hi = lt - 1
        elif 2 * (acc + wLess + wEqual) >= W: return v
        else:                                 acc += wLess + wEqual;  lo = gt + 1

totalWalk(xs, ws, p):
    return the sum of w * |x - p|   (64-bit)
```

Let's run it by hand on the main example, `W = 11`. The pivots are random; this is the run in the dry run below:

```text
part: 2 9 4 15 7 (people 3 1 2 1 4), acc = 0
round 1: pivot 15. below 15: 3+1+2+4 = 10 people, at 15: 1
         2 * (0 + 10) = 20 >= 11: the answer is below 15. keep 2 9 4 7
round 2: pivot 7. below 7: 3+2 = 5, at 7: 4
         2 * (0 + 5) = 10 < 11, but 2 * (0 + 5 + 4) = 18 >= 11: the answer is 7
total: 3*5 + 1*2 + 2*3 + 1*8 + 4*0 = 31
```

Now the second sample with an unlucky first pivot, to see `acc` at work. Houses `1 1, 2 1, 3 1, 100 10`, `W = 13`:

```text
round 1: pivot 2. below: 1 person, at 2: 1
         2 * (0 + 1) = 2 < 13; 2 * (0 + 1 + 1) = 4 < 13: the answer is above 2
         acc = 2, keep 3 100
round 2: pivot 3. below (in the part): 0, at 3: 1
         2 * (2 + 0) = 4 < 13; 2 * (2 + 0 + 1) = 6 < 13: above 3
         acc = 3, keep 100
round 3: pivot 100. below: 0, at 100: 10
         2 * (3 + 0) = 6 < 13; 2 * (3 + 0 + 10) = 26 >= 13: the answer is 100
```

**Why this example?** After round 1 the part holds only `3` and `100`, but the rule must still know that 2 people live further left. Without `acc`, round 2 would compare `2 · 0` and `2 · 1` with 13 and could never decide correctly. **`acc` is what lets the kept part forget its left neighbours without losing their weight.**

And a tie, `0 5, 10 5`, `W = 10`: with pivot 10, below it are 5 people and `2 · 5 = 10 ≥ 10`, so we keep the left part; then pivot 0: below it 0, at it 5, `2 · 5 = 10 ≥ 10`: the answer is 0. With pivot 0 first, the same: found at once. The `≥` sends the tie to the **smaller** position.

Here is the in-place version of round 1 of the main example, as the C++ and Java code does it. The positions and the people move **together**: every swap of two positions also swaps their people.

```text
start: lt = 0, i = 0, gt = 4     xs 2 9 4 15 7   ws 3 1 2 1 4   v = 15
xs[0] = 2  < 15: lt = 1, i = 1
xs[1] = 9  < 15: lt = 2, i = 2
xs[2] = 4  < 15: lt = 3, i = 3
xs[3] = 15 == 15: i = 4
xs[4] = 7  < 15: swap with xs[3]; lt = 4, i = 5   xs 2 9 4 7 15   ws 3 1 2 4 1
i > gt: below 15 is 0..3 (3+1+2+4 = 10 people), 15 is 4..4 (1 person)
```

**Why is it fast?** The same reason as plain quickselect. A random pivot lands in the middle half of the positions with chance 1/2, and then the kept part has at most 3/4 of the houses. The weights do not change this: the pivot is chosen by position, and the part shrinks by houses. Expected work: a small multiple of `n`, about `10^5` steps for `4 · 10^4` houses, plus one pass for the total.

Now the wrong turns.

The first and most common: **ignore the weights** and take the plain median of the positions. On the second sample that is 2, with total 982 instead of 294. The plain median is the answer only when every house holds the same number of people. **Lesson: a house with 10 people is 10 people at one spot; count people, not houses.**

The second: **the mean instead of the median**. A learner remembers "the best meeting point is the average". Take five houses with one person each at `0, 1, 2, 3, 100`. The average is `106 / 5 = 21.2`, and the nearest house to it is 3, with total `3 + 2 + 1 + 0 + 97 = 103`. The median house is 2, with total `2 + 1 + 0 + 1 + 98 = 102`. One far house drags the average a long way, but moves the median by at most one house. The average minimises the sum of **squared** distances. For the sum of plain distances, it is the median. **Lesson: the median minimises `|x − p|`, the mean minimises `(x − p)^2`.**

The third: **`>` instead of `≥`**. The code stops where `2 · running > W`. On `0 5, 10 5` the running count reaches exactly 5 at 0, which is not more than half, so the code goes on and stops at 10. The total 50 is right, the position is wrong. **Lesson: on a flat stretch, "first reaches half" is the left end; "first passes half" is the right end. Read which one the statement wants.**

The fourth: **32-bit sums**. In Java with `int`, `W` for `4 · 10^4` houses of `10^5` people is `4 · 10^9`, which wraps around to a negative number; then `2 · cum ≥ W` is true at the very first house. And one term `10^5 · 10^9 = 10^14` overflows on its own. On the test `0 100000, 1000000000 100000` the correct total is `10^14`, and an `int` prints `276447232`.

The fifth: **try every house**. It is the brute force, correct and `O(n^2)`: `1.6 · 10^9` steps for `4 · 10^4` houses.

The sixth is the one this chapter is about: **a fixed pivot**. If weighted quickselect always takes the last house of the part as the pivot, a test where the houses arrive in rising position order makes every pivot the largest position. If the weighted median is near the left, each round removes one house: `O(n^2)`. And a two-way split has the same trouble when many houses share one position. Our tests include positions in rising and falling order and all houses at one position. Random pivot, three-way split: both are needed again.

Count it on a small case. Six houses with one person each at `1 2 3 4 5 6`, given in that order, `W = 6`, and the pivot is always the **last** house of the part:

```text
round 1: pivot 6. below: 5 people, 2 * 5 >= 6: keep 1..5     6 houses looked at
round 2: pivot 5. below: 4, 2 * 4 >= 6: keep 1..4            5 houses
round 3: pivot 4. below: 3, 2 * 3 >= 6: keep 1..3            4 houses
round 4: pivot 3. below: 2, 2 * 2 < 6; with 3: 2 * 3 >= 6: found 3    3 houses
looked at: 6 + 5 + 4 + 3 = 18
```

Each round removed one house. For `4 · 10^4` houses in rising order that is about `n^2 / 2 · 3 / 4 = 6 · 10^8` steps, about a thousand times the sorted solution and thousands of times the random one.

Why does the loop always end? Each round either returns or throws away at least the pivot's block of houses, which is never empty. And the answer is never thrown away, as shown above, so when the part gets small enough the answer's own block is found.

How much stack? None: the loop only moves `lo`, `hi` and `acc`. Here is the loop's whole state on the second sample with the unlucky pivots from above:

```text
round   pivot   lo..hi   acc before   wLess   wEqual   decision
1       2       0..3     0            1       1        above: acc = 2, lo moves
2       3       2..3     2            0       1        above: acc = 3, lo moves
3       100     3..3     3            0       10       found: 100
```


## Writing The Solution

If the proof and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `W` a 64-bit sum? Yes.
- Do positions and people move **together** in every swap? Yes.
- Is the pivot a random position from `lo..hi`? Yes.
- The three tests use `acc + wLess` and `acc + wLess + wEqual`, with `≥`. Yes.
- When we keep the bigger part, do we add `wLess + wEqual` to `acc`? Yes; when we keep the smaller part, `acc` stays.
- Is the total a 64-bit sum (a `BigInt` in JavaScript)? Yes.
- `weightedMedian` works on a copy (or the order does not matter afterwards). The total does not depend on the order of the houses, so even the reordered arrays give the right total.

[[code-tabs]]

The Python reference builds new lists for the kept part with comprehensions, like the other problems of this chapter, and uses a fixed seed so that the dry run is the same every time. In C++, Java and C the split is in place; JavaScript computes the total with `BigInt`.

> **Note:** In C++ you could also call `nth_element` on pairs `(x, w)`, but it finds the `k`-th house, not the house where the **weight** crosses half. You would still need a loop over the parts. Writing the weighted version yourself is the point: quickselect works for any rule that, given a pivot, tells you which side holds the answer.

## Testing / Reflection

Let's watch the code on the first sample: the two rounds of weighted quickselect, then the walk added house by house.

[[visual:weighted-median-dry-run]]

### What is the time complexity?

Weighted quickselect takes expected **`O(n)`** time: each round is linear in the part, and the part shrinks to at most 3/4 at least every second round on average. The total walk is one more `O(n)` pass. So the time complexity is expected **`O(n)`**, against `O(n log n)` for sorting and `O(n^2)` for trying every house.

```text
n          try every house       sort + running count      weighted quickselect
1000       10^6                  about 10^4                about 4 * 10^3
40000      1.6 * 10^9            about 6 * 10^5            about 1.6 * 10^5
```

### What is the space complexity?

`O(n)` for the copy of the positions and the people. No recursion, so `O(1)` stack.

### Interesting observations

- The best point depends only on the **order** of the houses and the **people** in each, never on the distances. Push the far house further away: the point stays.
- The total as a function of the point is **convex**: it falls, may stay flat for one stretch, then rises. That is why one crossing point, "the first time the running count reaches half", is enough.
- On a tie the whole stretch between two neighbouring positions is optimal. The statement's "smallest position" picks its left end, which is exactly what `≥` gives.
- The plain median is the weighted median with all weights 1. The `k`-th smallest is the weighted median's cousin: "the first position where the running count reaches `k`".
- Quickselect needs only one thing from a pivot: a way to tell which side holds the answer. Here that is a comparison of people counts with `W / 2`. Many problems fit this pattern.
- The two 64-bit traps are different: `W` overflows 32 bits at about `2 · 10^9` people, and a single term overflows at about `2 · 10^9` person-metres.

### Common mistakes

- Taking the median of the positions without the weights.
- Taking the weighted average: that minimises squared distances.
- `>` instead of `≥`: the larger end of a tie.
- `W`, the running count or the total in 32 bits.
- Swapping the positions but not the people in the partition.
- Forgetting `acc` when the bigger part is kept: the counts then only describe the part.
- A fixed pivot or a two-way split: `O(n^2)` on sorted positions or on many houses at one position.

There is also a quick way to check any printed point `p` by hand: count the people strictly below `p` and the people at or below `p`. The point is right exactly when

```text
2 * (people below p) < W <= 2 * (people at or below p)
```

For the first sample, `p = 7`: 5 people below, 9 at or below, and `10 < 11 ≤ 18`. For the tie `0 5, 10 5` and `p = 0`: 0 below, 5 at or below, and `0 < 10 ≤ 10`. The point 10 fails the left side, `10 < 10` is false, which is exactly why it is not the smallest.

Before trusting the fast solution, compare it with the brute force on many small random villages, with tiny position ranges (so houses share positions) and with the "tie" shape (exactly half of the people on the left). This **stress test** catches the `>` bug and a forgotten `acc` at once.

### Edge cases our tests check

One house, two equal families (a tie), two houses where the bigger family wins, the largest position and the largest family, all houses at one position, shared positions with a tie, a big family at position 0, input not in position order, positions 0 and `10^9`, and `4 · 10^4` houses that are random, at only 5 positions, split into two equal halves (a tie), in rising and falling order, at one position, with one family bigger than all others together, and half at 0 and half at `10^9` with the largest families, where the total reaches `2 · 10^18`.

### Interview follow-ups

- "The houses are on a grid, and people walk along streets (`|dx| + |dy|`)?" The two directions are independent: take the weighted median of the `x` positions and, separately, of the `y` positions.
- "The point can be anywhere on the road?" The same answer: between two houses the total is a straight line, so a house position is always among the best.
- "Two ration points, and each person walks to the nearer one?" Then the houses split into a left group and a right group, each served by its own weighted median. Try every split point with prefix sums over sorted houses: `O(n log n)`. For `k` points it becomes a dynamic programming problem.
- "People move in and out, and the panchayat asks for the best point after each change?" Keep the people counts in a Fenwick tree over the positions and binary search for the point where the prefix reaches half: `O(log^2 n)` or `O(log n)` per question. That is a later chapter.
- "Some houses are empty, `w = 0`?" Nothing breaks. An empty house adds 0 to the running count, so it can never be the first position to reach half: the position before it already had the same count and failed. The only special case is a village where every house is empty; then every point costs 0, and the smallest position is the answer. Our constraints say `w ≥ 1`, so this cannot happen here, but it is worth saying in an interview.
- "Minimise the largest walk instead of the total?" Then the best point is the house closest to the middle of the two extreme houses, and the weights do not matter at all.

**Reflection: the step argument showed that the total falls while fewer than half of the people are behind the point and rises after, so the answer is the weighted median. Quickselect finds it in expected linear time once we can tell, for any pivot, which side the answer is on: `acc` and two comparisons with `W / 2` do exactly that.**
