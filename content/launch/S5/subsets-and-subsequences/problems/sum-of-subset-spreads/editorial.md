## Problem

**Given `n ≤ 10^5` prices, add up `max - min` over all `2^n - 1` non-empty subsets, and print the total modulo `10^9 + 7`.**

```text
Input          Output
4              230
40 10 30 20
```

Sorted, the prices are 10, 20, 30, 40. The 15 non-empty groups have spreads that add up to 230.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The first question here is "how big is `n`?" With `n = 10^5` there are `2^100000 - 1` groups, a number with about 30000 digits. Any plan that touches the groups one at a time is dead before it starts. The question tells us what kind of answer to look for: a formula that counts.

Let's break the statement into its **key parts**:

- We get `n` **prices**, one per stall. Prices are **positive**, and they can **repeat**.
- A **group** is any **non-empty subset** of the stalls. The empty group is **not** counted (it has no costliest plate).
- The **spread** of a group is its **largest price minus its smallest price**. A group of one stall has spread 0.
- Two groups with different stalls are **different**, even if their prices are the same.
- We print the **sum of all spreads**, **modulo `10^9 + 7`**, as a number from 0 to `10^9 + 6`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long spreadSum(vector<long long> a) {
    // return the sum of (max - min) over all non-empty subsets, mod 10^9 + 7
}
```

We don't know the body yet. But we know it takes the prices and returns one number below `10^9 + 7`.

### Questions about the input

- Can `n` be 1? **Yes.** Then the only group has spread 0.
- Are the prices sorted? **No.** They come in stall order.
- Can prices repeat? **Yes.**
- Can a price be 0 or negative? **No**, from 1 to `10^6`. (The method would work for any integers.)
- How big is `n`? **Up to `10^5`.**

### Questions about the numbers

- How big is the true answer? **Huge.** For `n = 10^5` it is close to `2^(n-1) · 10^6`, about 30000 digits. That is why we print it modulo `10^9 + 7`.
- Does a price times a number below `10^9 + 7` fit in 32 bits? **No.** It can be about `10^15`. It fits in 64 bits.
- Can a step of the computation be negative? **Yes**, and this matters (we will see why).

### Questions about the output

- One number? **Yes.**
- Can the printed number be negative? **No.** It must be from 0 to `10^9 + 6`.
- Is the answer ever 0? **Yes**, when all prices are equal, or when `n = 1`.

> **Note:** "Print it modulo `10^9 + 7`" is a hint in disguise. It tells you the true answer is too big to hold, so the intended solution must **count** things with a formula, not list them.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's start with a small case and write out every group. Take the first sample, sorted: 10, 20, 30, 40.

```text
group            max  min  spread
{10}              10   10     0
{20}              20   20     0
{30}              30   30     0
{40}              40   40     0
{10, 20}          20   10    10
{10, 30}          30   10    20
{10, 40}          40   10    30
{20, 30}          30   20    10
{20, 40}          40   20    20
{30, 40}          40   30    10
{10, 20, 30}      30   10    20
{10, 20, 40}      40   10    30
{10, 30, 40}      40   10    30
{20, 30, 40}      40   20    20
{10, 20, 30, 40}  40   10    30
                           ----
                            230
```

15 groups, total 230. Now three examples.

```text
n = 1, a = [5]   ->  0
```

**Why this example?** The smallest case. The only group is `{5}`, with spread 0. It checks that we do not count the empty group and that a one-stall group adds nothing.

```text
n = 2, a = [4, 4]   ->  0
```

**Why this example?** Equal prices. There are 3 groups and every spread is 0. A method that gets confused by ties ("which 4 is the max?") shows it here.

```text
n = 5, a = [7, 7, 2, 9, 2]   ->  135
```

**Why this example?** Unsorted, with two pairs of equal prices. It has 31 groups, too many to list comfortably by hand, which pushes us to find a smarter way to count. It is also the second sample.

Some observations:

- **Observation 1:** `max - min` is a difference, so the total is (sum of all maxes) - (sum of all mins). We can handle the two parts separately.
- **Observation 2:** in the table, the column `max` contains 40 exactly 8 times, 30 exactly 4 times, 20 twice and 10 once. The counts 8, 4, 2, 1 are powers of two.
- **Observation 3:** the column `min` contains 10 exactly 8 times, 20 four times, 30 twice and 40 once: the same powers of two, in the other direction.
- **Observation 4:** so the total is `40 · 8 + 30 · 4 + 20 · 2 + 10 · 1 - (10 · 8 + 20 · 4 + 30 · 2 + 40 · 1) = 490 - 260 = 230`. The groups disappeared. We only need **how many times each price is the max, and how many times the min**.

### Brute force

The brute force is the pick/not-pick recursion from the lesson. We walk the items from index 0, carry the smallest and largest price picked so far, and at each leaf add the spread:

```python
def walk(i, lo, hi):
    if i == n:
        return hi - lo if lo is not None else 0  # the empty subset adds nothing
    x = a[i]
    picked = walk(i + 1, min(lo, x) if lo is not None else x,
                         max(hi, x) if hi is not None else x)
    return picked + walk(i + 1, lo, hi)
```

On `[40, 10, 30, 20]` the first leaf picks everything (spread 30), the next skips only 20 (spread 30), and so on, through all 16 leaves; the last leaf is the empty subset, which adds 0. It is correct, and it makes `2^(n+1) - 1` calls: about 65000 for `n = 15`, and `2^100001` for `n = 10^5`. Even `n = 60` gives about `1.15 · 10^18` leaves: more than 30 years of work at `10^9` leaves per second.

How fast does `2^n` grow? A quick table makes the point:

```text
n         2^n
10        1024
20        1048576
40        about 1.1 · 10^12
60        about 1.15 · 10^18
100000    a number with 30103 digits
```

A computer does about `10^9` simple steps per second. Up to `n = 20`, listing is instant. At `n = 40` it takes about 20 minutes. Past that, no machine will ever finish. Our `n` is `10^5`.

**Lesson: when `2^n` objects must be summed and `n` is large, the answer must come from counting how often each piece appears, not from visiting the objects.** This is called **contribution counting**: instead of asking "what does each group give?", ask "what does each item give, over all groups?".

### Optimal

Let's make Observation 2 exact. **Sort** the prices: `a[0] ≤ a[1] ≤ ... ≤ a[n-1]`. Now look at the pick/not-pick choices that make `a[i]` the maximum of a group:

- `a[i]` itself must be **picked**.
- Every later item `a[i+1], ..., a[n-1]` must be **skipped**. If any of them were picked, it would be at least as big, and we agree that the item with the **largest index** is "the max".
- Each earlier item `a[0], ..., a[i-1]` is **free**: picked or skipped, `a[i]` stays the max.

So the choices are fixed for `n - i` items and free for `i` items: `a[i]` is the max of exactly **`2^i`** groups. In the same way, `a[i]` is the min when it is picked, every earlier item is skipped, and the `n - 1 - i` later items are free: **`2^(n-1-i)`** groups.

```text
sorted index   0     1     ...   i     ...   n-1
choice         free  free  ...   PICK  skip  skip     ->  a[i] is the max: 2^i groups
choice         skip  skip  ...   PICK  free  free     ->  a[i] is the min: 2^(n-1-i) groups
```

This is the pick/not-pick tree again, but read differently. In the tree, the path of a group is a list of `n` choices. Fixing some choices and freeing the others is like counting the leaves of a part of the tree: `k` free choices give `2^k` leaves.

Let's see these counts inside the tree itself. Here is the pick/not-pick tree for the sorted prices `[10, 20, 30]`, with each leaf labelled by its group and its max. Left branches pick, right branches skip.

```text
                         decide 10
                 pick /             \ skip
            decide 20                 decide 20
          pick /   \ skip          pick /   \ skip
     decide 30    decide 30      decide 30    decide 30
      /    \       /    \         /    \       /    \
{10,20,30} {10,20} {10,30} {10}  {20,30} {20}  {30}   {}
  max 30   max 20  max 30 max 10 max 30 max 20 max 30   -
```

Look at the leaves with max 30. They are exactly the leaves reached by a **left** (pick) branch at the last level: 4 of them, `2^2`, one for each way to decide 10 and 20. The leaves with max 20 are reached by "pick 20" and then "skip 30": 2 of them, `2^1`, one for each way to decide 10. The leaf `{10}` is the only one with max 10: pick 10, skip both others, `2^0 = 1`. The empty leaf has no max and is not counted.

So the counts are just **sizes of parts of the tree**. Fixing the choice for one item halves the number of leaves; freeing it keeps both halves. We never need to build the tree to know how many leaves a part has: `k` free choices always give `2^k` leaves.

Put it together with Observation 1:

```text
answer = sum over i of  a[i] · 2^i  -  a[i] · 2^(n-1-i)
       = sum over i of  a[i] · (2^i - 2^(n-1-i))
```

**What about ties?** If `a[2] = a[3]`, a group with both has two items that could be called "the max". Our rule picks the one with the larger index after sorting, `a[3]`. Every group still gets exactly one max and one min, and the spread is the same either way, because the two prices are equal. So ties need no special care, as long as we use the index rule consistently.

**What about one-stall groups and the empty group?** The group `{a[i]}` alone is counted once among the `2^i` groups where `a[i]` is the max (all earlier items skipped) and once among the `2^(n-1-i)` groups where it is the min (all later items skipped). It adds `a[i] - a[i] = 0`, exactly as it should. The empty group has no picked item, so it is never counted as anyone's max or min. The formula handles both cases without a single `if`.

#### Hand run from index 0

Let's run the formula on the first sample. Sorted: `[10, 20, 30, 40]`, `n = 4`.

```text
i = 0   x = 10   as max 2^0 = 1   as min 2^3 = 8   10 · (1 - 8) = -70    total = -70
i = 1   x = 20   as max 2^1 = 2   as min 2^2 = 4   20 · (2 - 4) = -40    total = -110
i = 2   x = 30   as max 2^2 = 4   as min 2^1 = 2   30 · (4 - 2) =  60    total = -50
i = 3   x = 40   as max 2^3 = 8   as min 2^0 = 1   40 · (8 - 1) = 280    total = 230
```

230, the same as the table. Notice that the running total is **negative** for the first three steps. The small prices are mostly minimums, so they take away; the big prices are mostly maximums, so they add. The final answer is never negative (every spread is at least 0), but the partial sums can be.

And the second sample, `[7, 7, 2, 9, 2]`, sorted `[2, 2, 7, 7, 9]`, `n = 5`:

```text
i = 0   x = 2   2 · (1 - 16) = -30   total = -30
i = 1   x = 2   2 · (2 -  8) = -12   total = -42
i = 2   x = 7   7 · (4 -  4) =   0   total = -42
i = 3   x = 7   7 · (8 -  2) =  42   total = 0
i = 4   x = 9   9 · (16 - 1) = 135   total = 135
```

The middle item adds exactly 0: it is the max as often as it is the min. That is true for the middle of any odd-length sorted list.

#### Working modulo 10^9 + 7

For `n = 10^5`, `2^i` has up to 30000 digits. Python could hold it, but slowly; C++ and Java cannot hold it at all. So we keep everything modulo `p = 10^9 + 7`. Three rules from modular arithmetic:

- `(x + y) mod p = ((x mod p) + (y mod p)) mod p`;
- `(x · y) mod p = ((x mod p) · (y mod p)) mod p`;
- so we can reduce after every step and the final result is the same.

We build the powers by **doubling**: `pow2[0] = 1` and `pow2[j] = pow2[j - 1] · 2 mod p`. Each value stays below `p`, and the whole table costs `O(n)`.

```python
pow2 = [1] * n
for j in range(1, n):
    pow2[j] = pow2[j - 1] * 2 % MOD
```

Now the trap. `pow2[i] - pow2[n-1-i]` can be **negative**, as we saw in the hand run, and after reducing modulo `p` the order of the two values is random, so even a big price can get a negative difference. In Python, `%` always returns a value from 0 to `p - 1`, so `(-70) % p` is `p - 70`, and everything just works. In C++, Java, C and JavaScript, `%` keeps the **sign of the left side**: `-70 % p` is `-70`. If the final total is negative, the program prints a negative number. The fix is one line:

```cpp
long long diff = ((up - down) % MOD + MOD) % MOD;   // now 0 <= diff < MOD
total = (total + x % MOD * diff) % MOD;
```

Adding `MOD` before the last `%` moves a value from `-MOD < v < 0` into `0 < v + MOD < MOD`, and leaves a value that is already non-negative where it was (after the second `%`). With `diff` and `total` never negative, the answer is always in range.

Let's see the random order with real numbers. The table of powers grows normally up to `2^29`, and then it wraps:

```text
j       2^j            pow2[j] = 2^j mod (10^9 + 7)
28      268435456      268435456
29      536870912      536870912
30      1073741824     73741817
31      2147483648     147483634
```

`2^30` is bigger than `10^9 + 7`, so its remainder is `1073741824 - 1000000007 = 73741817`, much smaller than `pow2[29]`. Now take `n = 60` and the item at `i = 30`: its share is `a[30] · (pow2[30] - pow2[29]) = a[30] · (73741817 - 536870912)`, a negative number, even though `2^30 > 2^29` in real life. That is fine for the maths: the negative value is still the right remainder, only shifted by a multiple of `p`. It is only a problem if it reaches the output unfixed.

This also explains why the sign bug hides. On small tests the real sums stay below `10^9 + 7`, nothing wraps, and the printed value is right in every language. Only bigger tests, where the reduced values are in a random order, show a negative answer.

> **Note:** A good habit: in C++ and Java, whenever a subtraction appears in modular code, write `+ MOD` next to it at once. It costs nothing, and the bug it prevents is invisible on small tests, because small totals never wrap.

#### Wrong turns worth seeing

**Wrong turn 1: no sort.** It is tempting to apply `a[i] · (2^i - 2^(n-1-i))` to the prices as they come. But "every earlier item is free, every later item is skipped" gives a max only when the earlier items are smaller. On `[40, 10, 30, 20]` without sorting, 40 at index 0 would be counted as the max of 1 group and the min of 8, which is the opposite of the truth. The result is `40 · (1 - 8) + 10 · (2 - 4) + 30 · (4 - 2) + 20 · (8 - 1) = -280 - 20 + 60 + 140 = -100`, and Python prints `p - 100`. **Lesson: a counting argument that uses order ("earlier", "later") needs the data in that order.**

**Wrong turn 2: two sums and one subtraction at the end.** Some solutions keep `asMax` and `asMin` separately, each reduced modulo `p`, and print `(asMax - asMin) % MOD`. The true `asMax` is bigger than the true `asMin`, but after reducing, the order is random. About half of the big tests then print a negative number in C++ or Java. **Lesson: a reduced value has lost its size; never compare or subtract reduced values without adding `MOD`.**

**Wrong turn 3: real powers of two.** In Java, `1L << i` is `2^i` only for `i ≤ 62`. The products `a[i] · 2^i` pass `2^63` long before that, at about `i = 44` for prices near `10^6`, and wrap. From `i = 64` on, Java even shifts by `i mod 64`, so `1L << 64` is 1. The small tests pass. **Lesson: when the true value is huge, the power must be reduced as it is built, by doubling modulo `p`.**

**Wrong turn 4: listing the groups.** The brute force is a fine checker for `n ≤ 15`, and that is how we test the formula. But no trick of pruning saves it: every group has a spread, so every leaf must be visited. **Lesson: when every leaf matters and there are `2^n` of them, the search tree itself is the enemy; count instead.**

#### Why it is correct: a short proof

Take the sorted prices. For each non-empty group `G`, let `hi(G)` be the **largest index** in `G` and `lo(G)` the **smallest index**. Because the list is sorted, `a[hi(G)]` is the largest price of `G` and `a[lo(G)]` the smallest, so the spread of `G` is `a[hi(G)] - a[lo(G)]`, even with ties.

Summing over all groups, the total is `Σ_G a[hi(G)] - Σ_G a[lo(G)]`. In the first sum, group `G` adds `a[i]` exactly when `hi(G) = i`. The groups with `hi(G) = i` are: `i` is in `G`, no index above `i` is in `G`, and any subset of `{0, ..., i-1}` may be in `G`. There are `2^i` such subsets. So the first sum is `Σ_i a[i] · 2^i`. The same argument with `lo(G) = i` gives `Σ_i a[i] · 2^(n-1-i)` for the second sum. Subtracting gives the formula. Reducing modulo `p` at every step is allowed because `+`, `-` and `·` respect remainders.

#### Checking the formula against the brute force

A formula like this is easy to get slightly wrong: `2^i` against `2^(i+1)`, `n - 1 - i` against `n - i`. The brute force is the safety net. Run both on many small random inputs and compare:

```python
import random
for trial in range(1000):
    n = random.randint(1, 10)
    a = [random.randint(1, 5) for _ in range(n)]
    assert spread_sum(a) == brute(a), a
```

Small prices from 1 to 5 make many ties, which is where counting arguments usually break. If an assert fails, the printed list is a tiny input you can trace by hand. Our tests do the same thing in a fixed way: every small test is checked by the brute force too, and the big ones only by the five reference solutions agreeing.

There is also a quick sanity check without any code: the answer for two prices `[x, y]` must be `|x - y|`, because only the pair has a spread. The formula gives `x · (1 - 2) + y · (2 - 1) = y - x` for sorted `x ≤ y`. Good.

#### How fast is it?

Sorting costs `O(n log n)`: about `1.7 · 10^6` comparisons for `n = 10^5`. The power table and the main loop are `O(n)` each, with a few multiplications per step. Python handles `10^5` steps in well under a second.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the prices **sorted** before the loop? Yes.
- Is `pow2[j]` built by doubling **modulo `p`**, starting from `pow2[0] = 1`? Yes.
- Is the share of `a[i]` equal to `a[i] · (pow2[i] - pow2[n-1-i])`, with `i` for the max and `n-1-i` for the min? Yes.
- In C++, Java, C and JavaScript, is `MOD` added before the last `%` of the difference, so nothing negative is printed? Yes.
- Are the products done in 64 bits (`long long`, `long`, `BigInt` in JavaScript)? Yes: `10^6 · (10^9 + 6)` is about `10^15`, past `2^53` too.
- For `n = 1`, is the answer 0? Yes: `a[0] · (pow2[0] - pow2[0]) = 0`.

The Python, C++ and Java references keep `x`, `up`, `down` and `total` in named variables, so the dry run can show each share.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. First the prices are sorted. Then each price adds its share: the small ones pull the total down, the big ones push it up, and it ends at 230.

[[visual:spreads-dry-run]]

### What is the time complexity?

Sorting is `O(n log n)`. The power table and the loop are `O(n)`. So the time complexity is `O(n log n)`, compared with `O(2^n)` for listing the groups.

### What is the space complexity?

The sorted copy and the power table take `O(n)`. No recursion is used, so the stack is `O(1)`. (The brute force has `n + 1` frames at most, but `2^n` leaves.)

### Interesting observations

- The sum over `2^n - 1` groups became a sum over `n` items. Swapping "for each group, for each item" into "for each item, how many groups" is the heart of contribution counting.
- The counts `2^i` come straight from the pick/not-pick tree: fix the choices that matter, free the rest, and each free choice doubles the count.
- Sorting gave the items an order that turns "is the max" into "has the largest index", which is easy to count.
- The middle item of an odd-length sorted list adds exactly 0, and the shares are antisymmetric: `a[i]` and `a[n-1-i]` get the counts `2^i - 2^(n-1-i)` and `2^(n-1-i) - 2^i`, equal and opposite.
- Negative intermediate values are normal in modular code. Python hides them; C++ and Java do not.
- After reducing, `pow2[30]` is smaller than `pow2[29]`. Reduced numbers keep their remainders but lose their sizes, so they cannot be compared.

### Common mistakes

- Forgetting to sort, so "earlier" does not mean "smaller".
- Subtracting two reduced values, or reducing a negative value, without adding `MOD` in C++ or Java.
- Computing `2^i` with a shift or a `pow` call without the modulo: overflow from about 40 items.
- Products in 32-bit `int`: `10^6 · 10^9` does not fit.
- Counting the empty group, or giving a one-item group a spread other than 0.
- Using doubles for powers of two: they lose exactness far below `2^100000`.
- Building `pow2` with `n` entries but reading `pow2[n - 1 - i]` with an off-by-one, such as `pow2[n - i]`: it reads past the end for `i = 0`, or gives every item the wrong count.
- Taking the modulo only at the very end in Python: the answer is right, but the numbers grow to thousands of digits and the loop becomes far slower than it needs to be.

### Edge cases our tests check

`n = 1`; two equal prices; all prices equal (answer 0) for small and big `n`; prices already sorted and sorted the wrong way, which hurts a solution that does not sort; only two distinct prices; many ties; `n = 64` and `n = 200`, where exact powers overflow; big random tests where the reduced max part is smaller than the reduced min part, so a missing `+ MOD` shows up; and `n = 10^5`.

### Interview follow-ups

- "Sum of `max` over all non-empty subsets (no `min`)." Just `Σ a[i] · 2^i` after sorting.
- "Sum of `max - min` over all **contiguous** subarrays instead of subsets." The counts change: `a[i]` is the max of the subarrays where it is the biggest, found with a monotonic stack (previous and next greater element). Same contribution idea, different counting.
- "Only subsets of size exactly `k`." Then `a[i]` is the max of `C(i, k - 1)` subsets: choose the other `k - 1` items among the `i` earlier ones. You need binomial coefficients modulo `p`.
- "Sum of `max · min`?" Pair the items: for `i < j`, the pair `(a[i], a[j])` is the (min, max) of `2^(j - i - 1)` subsets. A prefix sum makes it `O(n)` after sorting.
- "What if prices can be negative?" Nothing changes: the proof never used positivity.
- "Print the exact answer, without the modulo." In Python the same loop works with real powers `2 ** i`, but each step now handles numbers with thousands of digits, so it is far slower; in C++ or Java you would need a big-number type. That is why the problem asks for the remainder.

**Reflection links a new idea to an old one: the pick/not-pick tree of the lesson lists subsets one by one; here we used the same tree only to count its leaves, by fixing some choices and freeing the rest. Sorting from the earlier stages supplied the order that made the counting simple.**
