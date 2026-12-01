## Problem

**House `i` stands at `(x[i], y[i])`. A tank goes at a whole-number point `(X, Y)`, and the pipe of house `i` is `|x[i] − X| + |y[i] − Y|` long. Print the smallest total pipe length, and the number of points `(X, Y)` that give it. Up to `5 · 10^4` houses, coordinates up to `10^6` in size.**

```text
Input      Output
4          13 9
1 1
5 2
2 6
4 4
```

On the east-west axis the houses are at `1 5 2 4`. Any `X` from 2 to 4 gives the least total, 6: for `X = 3` it is `2 + 2 + 1 + 1`. On the north-south axis the houses are at `1 2 6 4`, and any `Y` from 2 to 4 gives 7. So the best total is `6 + 7 = 13`, and there are `3 · 3 = 9` best points.

## Understand The Problem

Let's not jump to code. This is a ladder problem, so first we find out what kind of problem it is. The story is about a grid and a tank, but the formula is a sum of absolute differences. Two facts turn it into a known problem: the cost **splits** into an `x` part and a `y` part, and "minimise a sum of `|value − point|`" is the classic job of the **median**. Finding a median without sorting is the job of **quickselect**.

> **Note:** In an interview, for any "best meeting point" question, ask first: "is the distance Manhattan or straight-line?", "must the point be one of the houses, or anywhere?" and "do you want the point, the cost, or how many points tie?". Here: Manhattan, anywhere on whole numbers, and the cost plus the number of ties.

Let's break the statement into its **key parts**:

- The distance is **Manhattan**: `|x − X| + |y − Y|`.
- The tank can be at **any whole-number point**, on a house or not.
- We print the **least total** and the **number of best points**.
- Houses can share a point. Each still counts once in the sum.
- The total can reach `5 · 10^4 · 4 · 10^6 = 2 · 10^11`, and the count up to `(2 · 10^6 + 1)^2 ≈ 4 · 10^12`: **64 bits** for both.

Before any logic, let's write the shape of the functions we will fill in:

```python
def kth_smallest(a, k):
    # the k-th smallest value of a, k from 0
    ...

def best_on_line(a):
    # a: coordinates of the houses on one axis
    # return (cost, ways): the least sum of |a[i] - P| over whole numbers P,
    # and how many whole numbers P give it
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size. We also know that the second function will call the first one, twice, once for each middle rank.

### Questions about the input

- How many houses? **1 to `5 · 10^4`.**
- How big are the coordinates? **From `−10^6` to `10^6`.** They can be negative.
- Can two houses be at the same point? **Yes.**
- Are the houses sorted? **No.**

### Questions about the method

- Can we treat `X` and `Y` separately? **Yes.** The total is `Σ |x[i] − X| + Σ |y[i] − Y|`. The first sum depends only on `X`, the second only on `Y`. So the best `X` and the best `Y` can be chosen independently, and the best points are all pairs of a best `X` and a best `Y`.
- Where is the best `X` on one axis? **At a median** of the `x` values. We will prove it below by counting houses on each side.
- May we try every house's `x` as `X`? **It is correct, but slow**: `n` candidates, each with an `O(n)` sum, `2.5 · 10^9` steps per axis.
- Do we need the values sorted? **No.** We need only the one or two **middle** values. Quickselect finds a given rank in expected `O(n)`, without sorting.

### Questions about the output

- How many best `X` values are there? **One when `n` is odd** (the middle value), and **every whole number between the two middle values** when `n` is even.
- So the number of best points is `waysX · waysY`. It can be about `4 · 10^12`, past `2^31`.
- Can the least total be 0? **Yes**, when every house stands at the same point; then the only best point is that point, and the count is 1.

### Which tool and why

The clue was "minimise a sum of absolute differences", with up to `5 · 10^4` values on each axis. The answer to that is always "a median", and the tool to find a median quickly is **quickselect**: pick a pivot, split the values into smaller, equal and bigger, and keep only the part that holds the rank we want. Sorting would also work in `O(n log n)`, and it is a fine backup, especially in a contest where every minute counts; quickselect does it in expected `O(n)` and is the tool this problem trains. No heap or stack is needed: nothing changes over time, we only need two order statistics per axis.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
houses (0, 0), (0, 0), (0, 0), (9, 0)    ->  9 1
```

**Why this example?** The **average** of the `x` values is `2.25`, which rounds to 2. With `X = 2` the `x` part costs `2 + 2 + 2 + 7 = 13`. With `X = 0` (the median) it costs `0 + 0 + 0 + 9 = 9`. One far house pulls the average, but not the median. The average minimises the sum of **squared** distances, not of distances.

```text
houses (1, 1), (5, 2), (2, 6), (4, 4)    ->  13 9
```

**Why this example?** It is the first sample. `n` is even. On each axis the two middle values are 2 and 4, and every whole number from 2 to 4 is best: 3 values. A solution that counts `4 − 2 = 2` instead of `4 − 2 + 1 = 3` prints `13 4`.

```text
houses (-4, 2), (6, -3), (1, 1)          ->  15 1
```

**Why this example?** It is the second sample. `n` is odd, so each axis has one middle value (1 on both axes) and one best point, `(1, 1)`, which happens to be a house. Negative coordinates work the same way.

```text
25000 houses near (-10^6, -10^6), 25000 near (10^6, 10^6)   ->  count about 4 · 10^12
```

**Why this example?** The two middle values on each axis are almost `2 · 10^6` apart, so each axis has about `2 · 10^6` best values, and the product is about `4 · 10^12`. In 32-bit arithmetic it wraps around.

Let's write down what we notice:

- The cost splits: `total(X, Y) = fx(X) + fy(Y)`. So `min total = min fx + min fy`, and the number of best points is `(number of best X) · (number of best Y)`.
- On one axis, sort the values (only in our heads): `v0 ≤ v1 ≤ ... ≤ v(n−1)`. Move the point `P` one step right, from `P` to `P + 1`. Every value `≤ P` gets 1 farther, every value `≥ P + 1` gets 1 closer. So `f(P + 1) − f(P) = (count ≤ P) − (count ≥ P + 1)`.
- While fewer than half the values are `≤ P`, moving right helps. Once more than half are `≤ P`, moving right hurts. The turning point is the middle of the sorted list.
- If `n` is odd, the change is negative before the middle value `v((n−1)/2)` and positive after it: **one** best point.
- If `n` is even, the change is exactly 0 for every `P` from `v(n/2 − 1)` up to `v(n/2) − 1`: half the values on each side. So **every** whole number from `v(n/2 − 1)` to `v(n/2)` is best.

The two formulas in one line: `lo = v((n − 1) / 2)`, `hi = v(n / 2)` (integer division), the best values are `lo, lo + 1, ..., hi`, and there are `hi − lo + 1` of them. For odd `n`, `lo == hi` and the count is 1.

### Brute force

The first correct idea tries every point. On one axis, the best point is always at a house coordinate (or between two of them), so trying the coordinate of every house as the candidate is enough to find the least cost:

```python
def best_on_line(a):
    best, lo, hi = None, None, None
    for c in a:                                 # every house's coordinate as a candidate
        s = sum(abs(v - c) for v in a)
        if best is None or s < best:
            best, lo, hi = s, c, c
        elif s == best:
            lo, hi = min(lo, c), max(hi, c)
    return best, hi - lo + 1
```

It is correct: the best values form a range whose ends are house coordinates, so the smallest and largest best candidates are exactly `lo` and `hi`. But it is `O(n^2)` per axis: `2.5 · 10^9` steps for `5 · 10^4` houses, and two axes. Why are house coordinates enough as candidates? Between two neighbouring house coordinates the cost is a straight line in `P` (no house is crossed, so the step is the same every time). A straight line on an interval is smallest at one of its ends, and the ends are house coordinates. So no point strictly between two houses can be better than both of its neighbours; at best it ties them, and then the whole stretch between them is a tie, which `hi − lo + 1` counts.

That is our **wrong turn**: we tried every candidate because we did not know where the best one is, but the counting argument above tells us exactly where it is. The lesson: when a sum of absolute values is minimised, do not search, go straight to the median.

### Optimal

For each axis:

1. `lo = kth_smallest(a, (n − 1) // 2)`, `hi = kth_smallest(a, n // 2)`.
2. `cost = Σ |a[i] − lo|`. (Any best value gives the same cost; `lo` is one of them.)
3. `ways = hi − lo + 1`.

Then `total = costX + costY` and `count = waysX · waysY`.

Quickselect finds the `k`-th smallest value (from 0):

```text
kth_smallest(a, k):
    repeat:
        pivot = a random element of a
        less  = elements < pivot
        equal = count of elements == pivot
        more  = elements > pivot
        if k < len(less):                 a = less                       # the answer is among the smaller ones
        elif k < len(less) + equal:       return pivot                   # the answer is the pivot itself
        else:                             k -= len(less) + equal; a = more
```

Why is this expected `O(n)`? A random pivot splits the list so that, on average, the part we keep is at most about three quarters of it. The work is then about `n + 3n/4 + 9n/16 + ...`, at most `4n`. In the worst case (always the largest pivot) it is `O(n^2)`, but a random pivot makes that extremely unlikely; this is why the references pick the pivot at random. The **three-way** split matters too: with many equal values, a two-way split can keep almost the whole list every time.

Let's run the first sample by hand, from index 0. The `x` values are `1 5 2 4` (`n = 4`), so we need ranks `(4 − 1) // 2 = 1` and `4 // 2 = 2`.

- Rank 1. Say the pivot is 4: `less = [1, 2]`, `equal = 1`, `more = [5]`. `k = 1 < 2`, so keep `less = [1, 2]`. Say the pivot is 1: `less = []`, `equal = 1`, `more = [2]`. `k = 1` is past `0 + 1`, so `k = 0` and keep `[2]`. The pivot is 2, and `k = 0` lands on it: `lo = 2`.
- Rank 2, the same way: `hi = 4`.
- `costX = |1 − 2| + |5 − 2| + |2 − 2| + |4 − 2| = 1 + 3 + 0 + 2 = 6`, `waysX = 4 − 2 + 1 = 3`.

The `y` values are `1 2 6 4`: `lo = 2`, `hi = 4`, `costY = 1 + 0 + 4 + 2 = 7`, `waysY = 3`. The output is `13 9`.

### Quickselect in place: the three pointers

The C, C++, Java and JavaScript references do not build new lists. They split the current range `[lo, hi]` of the array in place, with three pointers. Let's follow one split of `1 5 2 4` with pivot 4, looking for rank 1:

```text
start      [1 5 2 4]   lt = 0, i = 0, gt = 3
a[0] = 1   1 < 4: swap a[lt], a[i]; lt = 1, i = 1      [1 5 2 4]
a[1] = 5   5 > 4: swap a[i], a[gt]; gt = 2              [1 4 2 5]
a[1] = 4   4 == 4: i = 2                                [1 4 2 5]
a[2] = 2   2 < 4: swap a[lt], a[i]; lt = 2, i = 3       [1 2 4 5]
stop       i > gt
```

Now `a[0..1] = 1 2` are smaller, `a[2..2] = 4` is equal, `a[3..3] = 5` is bigger. Rank 1 is inside the smaller part (`1 < lt = 2`), so the next round works only on `[0, 1]`. The loop keeps three facts true: everything left of `lt` is smaller, everything from `lt` to `i − 1` is equal, and everything right of `gt` is bigger. When `i` passes `gt`, every value has its place. This is the same split as the Dutch national flag problem.

### What a bad pivot does

Suppose we always took the **first** value as the pivot, and the values come sorted: `1 2 3 ... n`. Looking for the middle rank, the pivot 1 removes one value, then 2 removes one more, and so on: about `n / 2` rounds of `n` steps each, `O(n^2)`. The tests of a judge can be built to do exactly that to a fixed pivot rule. A random pivot cannot be predicted by the test, so on every input the expected work is `O(n)`. This is the same reason quick sort picks its pivot at random.

### The cost function, drawn

For the `x` values `1 5 2 4`, here is `f(P) = Σ |x[i] − P|` for `P` from 0 to 6:

```text
P      0   1   2   3   4   5   6
f(P)  12   8   6   6   6   8  12
step     -4  -2   0   0  +2  +4
```

The step from `P` to `P + 1` is `(count ≤ P) − (count ≥ P + 1)`: at `P = 0` it is `0 − 4 = −4`; at `P = 1`, `1 − 3 = −2`; at `P = 2` and `P = 3`, `2 − 2 = 0`; at `P = 4`, `3 − 1 = +2`. The flat bottom runs from 2 to 4, exactly from the lower middle value to the upper middle value. The picture is a valley with a flat floor, and the floor is where the tank may go.

### A second wrong turn: the middle of the range

Another tempting guess is the midpoint between the smallest and the largest house, `(min + max) / 2`. It ignores how many houses sit where. For `0 0 0 9` it gives about 4, with cost `4 + 4 + 4 + 5 = 17`, while the median 0 costs 9. The lesson: the best point depends on **counts** of houses on each side, not on distances to the extremes.

### A third wrong turn: one axis at a time is "too simple"

Some people worry that choosing `X` and `Y` separately cannot be right, because a point is two numbers chosen together. But the cost has no term that mixes `X` and `Y`. Whatever `Y` is, the best `X` is the same, and the other way round. That is exactly when two choices can be made apart. With straight-line distance, `sqrt((x − X)^2 + (y − Y)^2)`, the terms do mix, and the problem becomes much harder (the geometric median has no simple formula).

## Writing The Solution

The plan in code:

1. Read the houses into two lists, `xs` and `ys`.
2. `best_on_line(xs)` and `best_on_line(ys)`, each with two quickselects, one sum and one subtraction.
3. Print `costX + costY` and `waysX · waysY`.

A few details matter in every language:

- **64 bits**: the cost and the count. In JavaScript both stay below `2^53` here (the count is at most about `4 · 10^12`), but the reference multiplies the two counts with `BigInt` anyway, so the code stays right if the limits grow.
- **Random pivots**: C++ uses `mt19937`, Java `Random`, C a small xorshift, JavaScript a small linear generator, Python `random.Random`. A fixed seed keeps runs repeatable.
- **In-place three-way partition** in C, C++, Java and JavaScript: `lt`, `i`, `gt` keep the parts `< pivot`, `== pivot` and `> pivot`, so equal values never make the loop slow.
- **The second quickselect** may reuse the reordered array: quickselect only moves values around, it never loses one.
- `cost` uses `lo`, not `hi`; both give the same total when `n` is even, because the cost is flat between them.

### Why not just sort?

Sorting both lists and reading the middle values is `O(n log n)`, about `5 · 10^4 · 16` steps per axis. That is fast enough here, and in a contest it is often the safest choice. Quickselect is `O(n)` expected and shows the idea that matters: we never needed the order of all values, only two ranks. In an interview, saying "sorting works in `O(n log n)`, and quickselect brings it to `O(n)` expected" is the full answer.

[[code-tabs]]

## Testing / Reflection

[[visual:tank-dry-run]]

Let's check the answers we expect for a few small cases before trusting the code. These are **sanity checks**: quick cases where we know the answer without any method.

- One house: the tank goes on it. Cost `0`, count `1`.
- Two houses at `(0, 0)` and `(3, 4)`: every point of the rectangle between them is best. Cost `3 + 4 = 7`, count `4 · 5 = 20`.
- All houses at one point: cost `0`, count `1`.
- Houses on one row (`y` the same): the `y` part costs 0 with one best value, and the count is the count on the `x` axis.

### A second hand run: the second sample

Houses `(−4, 2)`, `(6, −3)`, `(1, 1)`. `n = 3`, so both ranks are `1`.

- `x` values `−4 6 1`: the middle value is `1`. `costX = 5 + 5 + 0 = 10`, `waysX = 1`.
- `y` values `2 −3 1`: the middle value is `1`. `costY = 1 + 4 + 0 = 5`, `waysY = 1`.

The output is `15 1`: the only best point is `(1, 1)`, the third house itself.

### Testing the code yourself

1. Run the two samples.
2. Write the grid brute force (try every `(X, Y)` in the bounding box) and compare on a few hundred random tests with up to 7 houses and coordinates up to 6 in size, including negative ones.
3. Use tests with many houses at the same few points, so quickselect meets many equal values.
4. Make one large test with two far clusters, to check the 64-bit count, and one with `5 · 10^4` random houses for speed.
5. Run the same large test twice with different random seeds for the pivot. The answer must not change; only the time may change a little.

### How fast is fast enough?

| Method | Work for `n = 5 · 10^4` | Time |
|---|---|---|
| every point of the box | `(2 · 10^6)^2` points | never |
| every house as the candidate | about `5 · 10^9` | seconds |
| sort, read the middle | about `1.6 · 10^6` | a few ms |
| quickselect | about `4 · 10^5` expected | a few ms |

### Reading the clue in a contest

The story may be about a meeting point for friends, a warehouse for shops, or a bus stop on a straight road. The clue that does not change is a **sum of absolute differences** to minimise. In one dimension, think "median" at once. In a grid with Manhattan distance, think "median on each axis". If the question also asks **how many** best points there are, remember the flat floor between the two middle values when the count of houses is even. And if a constraint says the point must be one of the given places, the axes stop being independent, and you need a different method.

### Why the cost is the same anywhere on the floor

When `n` is even and `P` is between the two middle values, exactly half the houses are on each side. Moving `P` one step right brings `n / 2` houses one step closer and takes `n / 2` houses one step farther: the total does not change. That is why the code may compute the cost at `lo` and still be right for every best point. It is also a quick check of a hand calculation: compute the cost at `lo` and at `hi`; if they differ, something is wrong.

### Time and space

The time complexity is **`O(n)` expected**: four quickselects and two sums. The worst case of quickselect is `O(n^2)`, but random pivots make it practically impossible. The extra space is **`O(n)`** for the two coordinate lists (Python's list-based quickselect also makes temporary lists, whose total size is `O(n)` expected).

The brute force over every house is `O(n^2)`.

### Observations

- **Manhattan distance splits by axis.** When a cost is a sum of one term per axis, solve each axis alone and combine.
- **A sum of absolute differences is minimised at a median.** The proof is one line: moving the point changes the sum by (houses behind) minus (houses ahead).
- **Even counts give a flat floor.** Every whole number between the two middle values is best, both ends included.
- **Order statistics do not need a full sort.** Quickselect keeps only the part that holds the wanted rank.
- **Counts multiply.** The best points are all pairs of a best `X` and a best `Y`, so their number is a product, and products overflow first.
- **A random choice protects against crafted tests.** A fixed pivot rule has a bad input that a judge can build; a random pivot has none, only bad luck, and bad luck is rare.

### Common mistakes

- **Using the average** instead of the median.
- **Counting `hi − lo`** instead of `hi − lo + 1`.
- **An `int` count**: the product passes `2^31` when the middle values are far apart.
- **A two-way partition** that slows down badly on many equal values.
- **Trying every house as the tank**: correct, but `O(n^2)`, about `5 · 10^9` steps here.

### Edge cases tested

- `n = 1`; two houses; all houses at one point.
- Houses on one row, so one axis has a single value.
- Odd and even `n`, with negative coordinates.
- Two far clusters of houses, where the count is about `4 · 10^12`.
- Many houses at a few points (many equal values for quickselect).

### Interview follow-ups

- **"The tank must stand on a house."** Then the axes are no longer independent, because `(X, Y)` must be one of the `n` points. Sort `x` and `y` separately, use prefix sums to get each house's `x` cost and `y` cost in `O(log n)`, and take the best house: `O(n log n)`.
- **"Each house has `w[i]` people, and the pipe cost is per person."** Then the best point is a **weighted** median: the first value where the running weight reaches half the total.
- **"Straight-line pipes instead of lanes."** The geometric median has no closed form; iterative methods (like Weiszfeld's) approximate it.
- **"Houses keep being added, and after each one you must print the best cost."** Keep two heaps per axis split at the middle, the same trick as a running median, plus the sums of each side; the cost is `(count below · median − sum below) + (sum above − count above · median)`, updated in `O(log n)` per house.
- **"Two tanks, each house uses the nearer one."** Sort by `x + y` or by one axis and try split points; this becomes a much harder clustering problem in general, and a good answer says so before diving in.

**Reflection: a sum of absolute differences is minimised at the median, Manhattan distance lets each axis be solved alone, and quickselect finds the one or two middle values without sorting.**
