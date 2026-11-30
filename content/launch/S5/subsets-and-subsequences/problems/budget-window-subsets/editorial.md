## Problem

**Count the non-empty picks of `n` lots whose total price `s` lies in the closed window `L ≤ s ≤ R`. Answer `t` orders.**

```text
Input              Output
2                  2
2 0 150            1
100 60
1 5 5
5
```

In the first order the picks `[60]`, `[100]` and `[100, 60]` cost 60, 100 and 160. Two of them are inside `[0, 150]`. Taking nothing costs 0, which is also inside the window, but an order needs at least one lot. In the second order the one lot costs exactly `R = 5`, and the ends of the window count.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two questions matter most: "does the empty pick count?" (**No.**) and "are the ends of the window included?" (**Yes, both.**). Each of them is one character in the code, and each of them is one wrong answer if you guess.

Let's break the statement into its **key parts**:

- There are **`n` lots**, numbered from `0`, each with a **price from 1 to `10^9`**.
- A pick is a **subset** of the lots, so there are `2^n` picks, and **`2^n − 1` non-empty** ones.
- We **count**, we do not list. The answer is one number per order.
- The window is **closed**: `L ≤ s ≤ R`. A total equal to `L` or to `R` counts.
- The **empty pick never counts**. This is important: when `L = 0` its total `0` is inside the window, so a plain count is one too big.
- Totals go up to `20 × 10^9 = 2 · 10^10`, which is far above `2^31 − 1 = 2147483647`. The total must be a **64-bit number**.
- `countWindow` must be **recursive**, with two calls per lot: skip and take.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countWindow(const vector<long long>& prices, int i, long long total, long long low, long long high) {
    // base case: i == n, the pick is finished: 1 if low <= total <= high, else 0
    // recursive case: count with lot i skipped + count with lot i taken
}
```

We don't know every line yet. But we know what it takes (the next lot to decide and the total so far) and what it returns (a count).

### Questions about the input

- Can `n` be 1? **Yes.** Then there is one non-empty pick.
- How big is `n`? **At most 20**, so at most 1048575 non-empty picks in one order.
- Can prices repeat? **Yes.** Equal lots are still different lots.
- Can a price be 0? **No.** Every price is at least 1. Keep this in mind: it matters later.
- Can `L` be 0? **Yes.** Can `L` equal `R`? **Yes**, then the window is one point.
- How many orders? **At most 5**, and the sum of `2^n` over one input is at most `2^21`.

> **Note:** Small questions like "can a price be 0?" look silly, but here the answer decides how we remove the empty pick. One changed answer changes the program.

### Questions about the output

- One number per order? **Yes.**
- How big is the answer? At most `2^20 − 1 = 1048575`. It fits in an `int`, but the **totals** do not.
- Can the answer be 0? **Yes**, for example when `R` is below the cheapest lot.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1, price 7, L = 0, R = 0
picks: [] total 0 (not allowed), [7] total 7 (outside)
answer 0
```

**Why this example?** It is the smallest case and a trap. The only total inside the window belongs to the empty pick, which does not count, so the answer is 0, not 1.

```text
n = 2, prices 100 60, L = 0, R = 150
[]          total 0     inside, but empty
[60]        total 60    inside
[100]       total 100   inside
[100, 60]   total 160   outside
answer 2
```

**Why this example?** It is the first order of the first sample. It has one pick inside, one outside, and the empty pick inside the window, so it checks the rule "at least one lot".

```text
n = 4, prices 1000000000 999999999 1000000000 2, L = 2000000000, R = 3000000000
lots 0 + 2          2000000000   equal to L: inside
lots 0 + 1 + 2      2999999999   inside
lots 0 + 1 + 3      2000000001   inside
lots 0 + 2 + 3      2000000002   inside
lots 1 + 2 + 3      2000000001   inside
lots 0 + 1          1999999999   just below L
lots 0 + 1 + 2 + 3  3000000001   just above R
answer 5
```

**Why this example?** It is the second sample. The totals pass `2^31`, so it catches an `int` total. It has a total equal to `L` and two totals one step outside the window, so it checks both ends.

We will use the first sample for the hand run and the dry run: it is small, and it shows the empty pick and both kinds of leaves.

Some observations:

- There are `2^n` picks, one per list of `n` skip/take decisions.
- We only need the **total** of a pick, not the pick itself. So we can carry the total as a number and never build a list.
- Because every price is at least 1, a pick with at least one lot has total at least 1. So **the empty pick is the only pick with total 0**.
- The total of a pick can be bigger than any `int`. A sum of 3 prices can already pass `2^31 − 1`.

### Brute force

Every subset is a bitmask. Loop `m` from **1** to `2^n − 1` (starting at 1 skips the empty pick, mask 0), add the prices of the set bits, and test the window.

Let's run it by hand on the first order, prices `100, 60`, from `m = 1`:

```text
m = 1 = 01   bit 0 set: lot 0       total 100   100 <= 150, inside    ways = 1
m = 2 = 10   bit 1 set: lot 1       total 60    inside                ways = 2
m = 3 = 11   lots 0 and 1           total 160   160 > 150, outside    ways = 2
answer 2
```

```python
ways = 0
for m in range(1, 1 << n):
    s = sum(prices[i] for i in range(n) if m >> i & 1)
    if low <= s <= high:
        ways += 1
```

This is our `brute.py`. It is correct, and the mask loop never sees the empty pick. But each mask adds up `n` bits from scratch, so it does `O(2^n · n)` work: about 20 million steps for one order with `n = 20`, which is slow in Python. The recursion can reuse work: the total of a pick is the total of its parent pick plus at most one price.

### Optimal

Let's use the **leap of faith**. We make one promise:

> `countWindow(i, total)` returns the number of ways to decide lots `i` to `n − 1` so that `total` plus the taken prices lands in `[low, high]`.

With that promise the function is two lines:

- **Base case:** `i == n`. The pick is finished and its price is `total`. Return `1` if `low <= total <= high`, else `0`.
- **Recursive case:** skip lot `i`: `countWindow(i + 1, total)`. Take lot `i`: `countWindow(i + 1, total + prices[i])`. Return the sum.

```python
def count_window(prices, i, total, low, high):
    if i == len(prices):
        return 1 if low <= total <= high else 0
    skip = count_window(prices, i + 1, total, low, high)
    take = count_window(prices, i + 1, total + prices[i], low, high)
    return skip + take
```

There is no list here and nothing to undo: `total` is a number passed by value, so the skip call and the take call each get their own copy. Each call does `O(1)` work.

The call `countWindow(0, 0)` counts **every** pick in the window, the empty one too. Now use the observation: the empty pick is the only pick with total 0, and 0 is inside the window exactly when `L == 0` (because `L ≤ R` and `R ≥ 0`). So:

```python
ways = count_window(prices, 0, 0, low, high)
if low == 0:
    ways -= 1
```

Why may we trust the smaller calls? A call at `i` has `n − i` lots left, and both of its calls have one fewer. After `n − i` levels we reach `i == n`, where the answer is a single comparison and surely right. If the promise holds for `i + 1`, then the count for `i` is the count with lot `i` out plus the count with lot `i` in, and every pick is in exactly one of the two groups. That is induction.

#### The recursion tree for the first order

Each node is a call `f(i, total)` and shows what it returns.

```text
                          f(0, 0) = 3
               skip 100 /            \ take 100
              f(1, 0) = 2           f(1, 100) = 1
       skip 60 /     \ take 60    skip 60 /      \ take 60
     f(2, 0)       f(2, 60)      f(2, 100)      f(2, 160)
     0 in [0,150]  60 in         100 in         160 > 150
     returns 1     returns 1     returns 1      returns 0
```

The top call returns 3. The leftmost leaf is the empty pick (it skipped both lots), so main subtracts 1 and prints 2. The tree has 4 leaves and 7 calls; for `n` lots it has `2^n` leaves and `2^(n+1) − 1` calls, and it is `n + 1` calls deep.

#### The stack frames, step by step

```text
f(0, total=0)        skip lot 0: call f(1, 0)
  f(1, total=0)        skip lot 1: call f(2, 0)
    f(2, 0)              leaf: 0 <= 0 <= 150, returns 1
  f(1)                 skip = 1; take lot 1: call f(2, 60)
    f(2, 60)             leaf: inside, returns 1
  f(1)                 take = 1; returns 1 + 1 = 2
f(0)                 skip = 2; take lot 0: call f(1, 100)
  f(1, total=100)      skip lot 1: call f(2, 100)
    f(2, 100)            leaf: inside, returns 1
  f(1)                 skip = 1; take lot 1: call f(2, 160)
    f(2, 160)            leaf: 160 > 150, returns 0
  f(1)                 take = 0; returns 1 + 0 = 1
f(0)                 take = 1; returns 2 + 1 = 3
main                 low == 0, so ways = 3 - 1 = 2
```

At most 3 frames are on the stack at once. For `n = 20` that is 21 frames, safe everywhere.

#### Checking the second sample with the promise

Let's trust the calls on the second sample instead of following them. The top call splits on lot 0 (price `1000000000`).

- The **skip** side counts the picks of lots 1, 2 and 3 alone. Their largest total is `999999999 + 1000000000 + 2 = 2000000001`, inside the window; every other pick of these three lots is below `2000000000`. So the skip side returns 1.
- The **take** side starts with `total = 1000000000` and counts the picks of lots 1, 2 and 3 whose prices add up to a number between `1000000000` and `2000000000`. Lot 3 alone adds only 2, far too little, and all three lots add `2000000001`, one too many. The good ones are lot 2 (`2000000000`), lots 1 and 2 (`2999999999`), lots 1 and 3 (`2000000001`) and lots 2 and 3 (`2000000002`). So the take side returns 4.

The top call returns `1 + 4 = 5`, and since `L > 0` nothing is subtracted. The answer matches the expected output, and we only had to think about one level.

#### Why carrying the total is cheaper

In the brute force, mask `m` and mask `m + 1` may share almost all their lots, but each one adds its prices again from zero. In the recursion, a child gets its parent's `total` for free and adds at most one price. Every price is added once per edge of the tree, never again. That is the whole difference between `O(2^n · n)` and `O(2^n)`.

#### A wrong turn worth seeing

The tree count is so clean that it is tempting to print it directly:

```python
out.append(str(count_window(prices, 0, 0, low, high)))
```

On the first order this prints 3 instead of 2, and on `n = 1, price 7, L = 0, R = 0` it prints 1 instead of 0. Every test with `L > 0` still passes, which makes the bug easy to miss. **Lesson: the pick-or-skip tree always has the "take nothing" leaf. Every time you use it, ask whether that leaf is allowed.**

Another way to remove the empty pick is to carry a second argument, `taken`, the number of lots taken, and test `taken > 0` at the leaf. That works for any prices. Our subtraction is shorter, but it **depends on prices being at least 1**. If a price could be 0, the picks made only of zero-price lots would also have total 0, and subtracting 1 would no longer be enough.

The second wrong turn is the window test. `low <= total && total < high` looks harmless, but it drops every pick that costs exactly `R`. In the second order of the first sample the only pick costs exactly 5 and the answer drops from 1 to 0. **Lesson: say "at least" and "at most" out loud and write `<=` for both.**

The third wrong turn is the type. Each price fits in an `int`, so people write `int total`. Take the second sample: `1000000000 + 999999999 + 1000000000 = 2999999999`. In a 32-bit `int` this wraps to `2999999999 − 4294967296 = −1294967297`, which is below `L`, so a pick inside the window is lost and the program prints 4 instead of 5. **Lesson: the type of a sum depends on the largest sum, not on the largest item.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `i == n`, where the whole pick is decided? Yes.
- Is the window test `low <= total && total <= high`, with `<=` on both sides? Yes.
- Is `total` a 64-bit number (`long long` in C++ and C, `long` in Java), and so are `L` and `R`, which can reach `2 · 10^10`? Yes. Python has big integers and JavaScript numbers are exact up to `2^53`, far above `2 · 10^10`.
- Do we subtract 1 when `L == 0`, and only then? Yes.
- Is the recursion depth safe? `n + 1 ≤ 21` frames.
- Is the total work fine? The sum of `2^n` is at most `2^21`, so all the trees of one input have at most about 4.2 million calls.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. In the first order the leaves return 1, 1, 1 and 0, the inner calls add them up to 3, and main removes the empty pick. The second order has one lot and returns 1.

[[visual:window-dry-run]]

### What is the time complexity?

One order makes `2^(n+1) − 1` calls and each call does `O(1)` work (one addition, one comparison), so the time is `O(2^n)` per order. That is better than the brute force, which is `O(2^n · n)`, because the running total reuses the parent's sum instead of adding up all `n` prices again. Over one input the sum of `2^n` is at most `2^21`, so the whole time complexity is about 4.2 million calls: well under a second even in Python.

### What is the space complexity?

Only the call stack: at most `n + 1` frames, so `O(n)`. There is no list of lots, no output list, no array of totals.

### Interesting observations

- When we only count, the **pick itself is not needed**, only its total. Carrying the total as an argument removes all the backtracking work.
- The skip and take calls are **independent**: neither changes anything the other one reads. That is why no undo is needed here, unlike a shared list.
- The answer for `[0, R]` minus the answer for `[0, L − 1]` gives the answer for `[L, R]`. Counting "at most X" twice is another way to handle a window.
- With all prices equal to 1, the number of picks with total exactly `k` is `C(n, k)`. Our boundary test with `n = 20` and `L = R = 10` checks `C(20, 10) = 184756`.

### Common mistakes

- Counting the empty pick when `L = 0`.
- Using `<` for one end of the window.
- Keeping the total, `L` or `R` in a 32-bit `int`.
- Subtracting 1 always, even when `L > 0`: then the answer is one too small.
- Building the subset list at every leaf just to add it up: correct, but much slower.
- Reading `L` and `R` with `nextInt()` in Java: they can pass `2^31`, so the read itself fails.

### Edge cases our tests check

`L = R = 0` (answer 0), one lot equal to both ends, a window below the cheapest lot, a one-point window that only the full pick hits, `R = 2^32` (where a 32-bit total wraps to exactly 0), totals between `2^31` and `2 · 10^10`, equal prices, `n = 20` with every pick inside (1048575), and five orders whose `2^n` add up to `2^21`.

### Interview follow-ups

- "`n` is 40." `2^40` is too many leaves. Split the lots into two halves of 20, list the totals of each half, sort one list, and for each total of the other half count the partners in the window with two binary searches. That is **meet in the middle**, later in this chapter.
- "Print one pick that fits, and stop." Return a boolean and stop at the first true leaf, as the lesson showed for sum `k`.
- "Prices are positive and `R` is small." Stop a branch as soon as `total > R`: nothing below it can come back into the window. That is **pruning**.
- "Prices can be 0 or negative." Carry a `taken` count instead of subtracting 1, and do not prune on `total > R`.
- "The same lots, but a thousand different windows." Do not run the tree a thousand times. Collect all `2^n` totals once at the leaves, sort them, and answer each window with two binary searches: the first total `≥ L` and the first total `> R`. That uses binary search from the earlier stages in a new place.

**Reflection links a new idea to an old one: the last problem listed every leaf of the pick-or-skip tree; this one only counts leaves, so a single number replaces the shared list, and the old leap of faith, "count of the children added up", does the rest.**
