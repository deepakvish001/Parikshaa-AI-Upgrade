## Problem

**For every stretch of consecutive days, the swing is the biggest count minus the smallest count. Print the sum of all swings modulo `10^9 + 7`. Do it by counting, for each day, how many stretches it is the maximum of and the minimum of, with a stack.**

```text
Input       Output
4           13
3 1 2 4
```

The 10 stretches of `3 1 2 4` have swings `0, 0, 0, 0` (single days), `2, 1, 2` (pairs), `2, 3` (triples) and `3` (all four). Their sum is `13`.

## Understand The Problem

Let's not jump to code. In the lesson we added up the **minimum** of every subarray with the contribution technique, and saw that the maximum works the same way. This problem asks for the sum of `max - min`. It looks like a new quantity, but one line of algebra turns it into two problems we already know. The real work is in the **tie rule**, in **64-bit counts**, and in a **remainder that must not go negative**.

> **Note:** In an interview, when a problem asks for a sum over all subarrays, ask: "is the quantity a sum or a difference of simpler quantities?" Sums can be split. `max - min` over all stretches is the sum of maximums minus the sum of minimums.

Let's break the statement into its **key parts**:

- A **stretch** is a run of consecutive days `a[l..r]`, with `l ≤ r`. There are `n(n + 1) / 2` of them.
- Its **swing** is `max - min`. A single day has swing `0`.
- We print the **sum** of all swings.
- The sum is printed **modulo `10^9 + 7`**, and the remainder must be **between `0` and `10^9 + 6`**.
- Counts can be **`0`** and can **repeat**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long totalSwing(const vector<long long>& a) {
    // sum of maximums: for each day t, a[t] times the number of stretches whose max is a[t]
    // sum of minimums: the same with "min"
    // answer: (sum of maximums - sum of minimums), kept modulo 10^9 + 7 and never negative
}
```

We don't know every line yet. But we know there are two passes with a stack, one for maximums and one for minimums, and a careful subtraction at the end.

### Questions about the input

- How many days? **Up to `10^5`**, in one list.
- How big is a count? **Between `0` and `10^6`.**
- Can counts repeat? **Yes**, and many repeats make the tie rule matter.
- Can all counts be equal? **Yes.** Then every swing is `0`, and so is the answer.
- Is there more than one list in a test? **No.** Each test has exactly one list of days.

### Questions about the answer

- How big can the true sum be? Each swing is at most `10^6`, and there are about `5 · 10^9` stretches. So the sum is at most about `5 · 10^15`. That fits in a 64-bit integer, but not in a 32-bit one, and the statement asks for the remainder anyway, as many contest problems do. With bigger limits (counts up to `10^9`, more days) the exact sum would pass `9.2 · 10^18`, and the remainder would be the only way.
- Can the remainder be negative? **No.** The true answer is never negative, so its remainder is in `0..10^9 + 6`. Our code must make sure of that.

### Splitting the swing

For any stretch, `swing = max - min`. Adding over all stretches:

```text
sum of swings = (sum over stretches of max) - (sum over stretches of min)
```

So the task is two lesson problems, one with maximums and one with minimums. The lesson showed how to do the minimum one; the maximum one is the mirror image.

> **Note:** Splitting a sum like this is called **linearity**: the sum of a difference is the difference of the sums. It is the same idea as adding marks of two subjects separately and subtracting, instead of subtracting for each student first. It works for any number of terms, as long as we only add and subtract.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Positions count from 0.

```text
a = 3 1 2 4        ->   13
```

**Why this example?** It is sample 1, small enough to list every stretch by hand. Later we will get `13` again as `30 - 17`: the sum of maximums minus the sum of minimums.

```text
a = 7 7 7 7 7      ->   0
```

**Why this example?** All equal. Every swing is `0`. But every stretch still has a maximum (and a minimum), and those maximums are all `7`. If a method counts the same stretch twice for the maximums and twice for the minimums, it still gets `0` here. So this example cannot catch a tie bug. We need the next one.

```text
a = 2 5 2 5 2      ->   30
```

**Why this example?** Equal maximums (`5` twice) and equal minimums (`2` three times), but different from each other. The stretch `5 2 5` has two days with the maximum. If both of them claim it, the sum of maximums is too big, and nothing on the minimum side cancels it out.

Some observations:

- The answer only depends on which day is the maximum and which is the minimum of each stretch.
- A day `t` is the maximum of a stretch if the stretch contains `t` and no bigger day. Going left from `t`, the stretch may start anywhere until it meets a bigger day; going right, the same.
- So the number of stretches with maximum at `t` is "number of possible starts" times "number of possible ends". That is the **contribution technique** from the lesson.

### Brute force

The direct way: for every start `l`, walk right and keep the running max and min.

```python
for l in range(n):
    hi = lo = a[l]
    for r in range(l, n):
        hi = max(hi, a[r])
        lo = min(lo, a[r])
        total += hi - lo
```

It is correct, and it is how our checker works on small tests. But it visits every stretch: `n(n + 1) / 2`, about `5 · 10^9` for `n = 10^5`. That is far too slow in any language.

### Optimal

Let's count the stretches whose **maximum** is at day `t`.

- Let `p` be the nearest day **before** `t` with a count **strictly bigger** than `a[t]` (or `-1` if there is none). The stretch may start at any day from `p + 1` to `t`: **`t - p`** choices.
- Let `i` be the nearest day **after** `t` with a count **bigger than or equal to** `a[t]` (or `n` if there is none). The stretch may end at any day from `t` to `i - 1`: **`i - t`** choices.
- So day `t` is the maximum of `(t - p) · (i - t)` stretches, and it adds `a[t] · (t - p) · (i - t)` to the sum of maximums.

**The tie rule.** Why is one side strict and the other not? Take the stretch `5 2 5` inside `2 5 2 5 2` (days 1 to 3). Its maximum `5` appears at day 1 and day 3. With our rule, day 1 stops on the right at day 3 (an **equal** count stops it), so day 1 does not own this stretch. Day 3 does not stop on the left at day 1 (only a **strictly bigger** count stops it), so day 3 owns it. Every stretch with several equal maximums belongs to the **last** of them, exactly once. If both sides were strict, both days would claim it. If both sides stopped at equal counts, nobody would.

**One stack pass gives both `p` and `i`.** Walk `i` from left to right with a stack whose counts **strictly fall** from bottom to top. When `a[i]` is **bigger than or equal to** the top, pop the top `t`:

- `i` is the first day after `t` with a count `≥ a[t]`. That is `t`'s right stop.
- The new top of the stack is the nearest day before `t` with a count `> a[t]`. That is `t`'s left stop `p`. (Days between them were popped earlier, by `t` or by days that `t` popped, so they are all `≤ a[t]`.)

So at the pop we have everything: `a[t] · (t - p) · (i - t)`. At the end, a pretend day `i = n` pops everything left: those days have no right stop, so their ends reach the last day.

```python
stack = []
for i in range(n + 1):
    while stack and (i == n or a[stack[-1]] <= a[i]):
        t = stack.pop()
        p = stack[-1] if stack else -1
        sum_max += a[t] * (t - p) * (i - t)
    stack.append(i)
```

The **minimum** pass is the same with the comparisons flipped: the stack **strictly rises**, and we pop while the top is `>= a[i]`.

Let's run the maximum pass by hand on `3 1 2 4`:

```text
i  a[i]  what happens                                        sum_max  stack
0  3     push 0                                              0        0
1  1     3 is not <= 1; push 1                               0        0 1
2  2     pop t=1 (1 <= 2): p=0, 1*(1-0)*(2-1) = 1            1        0
         3 is not <= 2; push 2                               1        0 2
3  4     pop t=2 (2 <= 4): p=0, 2*(2-0)*(3-2) = 4            5        0
         pop t=0 (3 <= 4): p=-1, 3*(0+1)*(3-0) = 9           14       (empty)
         push 3                                              14       3
4  end   pop t=3: p=-1, 4*(3+1)*(4-3) = 16                   30       (empty)
```

And the minimum pass:

```text
i  a[i]  what happens                                        sum_min  stack
0  3     push 0                                              0        0
1  1     pop t=0 (3 >= 1): p=-1, 3*(0+1)*(1-0) = 3           3        (empty)
         push 1                                              3        1
2  2     1 is not >= 2; push 2                               3        1 2
3  4     2 is not >= 4; push 3                               3        1 2 3
4  end   pop t=3: p=2, 4*(3-2)*(4-3) = 4                     7        1 2
         pop t=2: p=1, 2*(2-1)*(4-2) = 4                     11       1
         pop t=1: p=-1, 1*(1+1)*(4-1) = 6                    17       (empty)
```

`30 - 17 = 13`, the sample answer. Check one number: day 3 (`4`) owns `4 · 1 = 4` stretches as the maximum: `[3..3]`, `[2..3]`, `[1..3]`, `[0..3]`. All four end at day 3 and contain the `4`. Correct.

**The numbers are big.** `(t - p) · (i - t)` can be `5 · 10^4 · 5 · 10^4 = 2.5 · 10^9`: more than an `int` holds. Times `a[t] ≤ 10^6` it is up to `2.5 · 10^15`, which fits in a 64-bit integer, and with our limits even the whole sum of maximums fits (at most about `5 · 10^15`). So you could add exactly and reduce once at the end. We reduce as we go anyway, in C++, Java and C: it stays safe if the limits grow, and it is the usual way to write modular sums:

```text
count   = (t - p) * (i - t) % MOD              (64-bit multiply)
sum_max = (sum_max + a[t] % MOD * count) % MOD
```

Each step stays below `10^6 · 10^9 + 10^9`, far below `9.2 · 10^18`.

**The subtraction.** Both sums are now remainders in `0..MOD - 1`. Their difference can be negative even though the true difference is not: for example `sum_max` may be `5` after reduction while `sum_min` is `10^9`. In C++, Java and C, `%` of a negative number is negative. So we write:

```text
answer = ((sum_max - sum_min) % MOD + MOD) % MOD
```

In Python integers never overflow and `%` is never negative for a positive `MOD`, so the reference adds exactly and reduces once at the end. JavaScript uses `BigInt` for the sums, because its numbers lose precision above `2^53`.

> **Note:** A remainder can go negative **only** when you subtract. Every time you write a minus sign in modular code, add `MOD` before the last `%`. It costs nothing and it removes a whole class of bugs.

#### A wrong turn: strict on both sides

Someone writes the previous-bigger and next-bigger passes with the same comparison, strict on both sides. Then in `2 5 2 5 2` the stretch `5 2 5` is claimed by both `5`s, and the same for longer stretches with two `5`s. The sum of maximums is too big. The minimums are also double counted, but the two errors are different sizes, so they do not cancel: the program prints a wrong number. On all-equal arrays it happens to print `0`, which is why tests with **different** repeated values are needed. **Lesson: the tie rule must break ties, so the two sides must differ: one strict, one not.**

#### A wrong turn: forgetting to add `MOD` back

The passes are right and both sums are reduced, but the program prints `(sum_max - sum_min) % MOD`. On small tests the sums never reach `MOD`, so it passes. On a big test where the reduced `sum_min` happens to be larger than the reduced `sum_max`, it prints a negative number. **Lesson: small tests cannot catch modular bugs. Test with values big enough that the sums pass `MOD`.**

#### A wrong turn: the count in `int`

`int count = (t - p) * (i - t);` looks harmless. For a peak in the middle of `10^5` days it is about `2.5 · 10^9`, and it wraps to a negative number. **Lesson: when you multiply two sizes, ask how big each can be. Two numbers up to `10^5` multiply to `10^10`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Maximum pass: pop while `a[top] <= a[i]`, or at the pretend day `i = n`. Yes.
- Minimum pass: pop while `a[top] >= a[i]`, or at `i = n`. Yes.
- `p` is the new top after the pop, or `-1`. Yes.
- `count = (t - p) · (i - t)` in 64 bits. Yes.
- Each sum reduced modulo `10^9 + 7` as it grows (not needed in Python). Yes.
- The final difference made non-negative with `+ MOD`. Yes.
- The stack is reset between the two passes. Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the maximum pass adds `30`, the minimum pass adds `17`, and the answer is the difference.

[[visual:station-swing-dry-run]]

### What is the time complexity?

Each pass pushes every index once and pops it once (the pretend day `n` pops the rest). So each pass is `O(n)`, and with two passes the time complexity is `O(n)`: about `4 · 10^5` stack moves for `10^5` days, against `5 · 10^9` stretches for the brute force.

### What is the space complexity?

One stack of at most `n + 1` indices, used twice: `O(n)`.

### Interesting observations

- The answer is the same if we reverse the days: the stretches are the same sets of days.
- Adding the same number to every day does not change the answer: max and min both go up by it.
- The ownership counts of the maximum pass add up to `n(n + 1) / 2`, the number of stretches, because each stretch is owned exactly once. The same holds for the minimum pass. This is a great self-check: if your counts do not add up to `n(n + 1) / 2`, your tie rule is broken.
- The tie rule may be swapped (strict on the right, not strict on the left): then the **first** equal maximum owns the stretch. Both are correct, as long as the two sides differ.
- A peak in the middle owns about `n^2 / 4` stretches, a peak at the end about `n`. Where a big value stands matters as much as how big it is.

### Common mistakes

- The same comparison on both sides: ties counted twice or never.
- Forgetting the pretend day `i = n`, so the days left on the stack never add anything.
- Computing `(t - p) · (i - t)` in 32 bits.
- Storing a sum in a 32-bit `int`: even one term, `a[t] · count`, can be `2.5 · 10^15`.
- Printing a negative remainder.
- Reducing `a[t] · count` modulo `MOD` but forgetting to reduce `count` first, so the product can pass `2^63`.

### Edge cases our tests check

One day, two equal days, all days equal (answer `0`), counts that are `0`, rising and falling rows, a single high peak in the middle (the biggest counts, which break a 32-bit count), a deep valley in the middle, only three different values (many ties on both sides), a high-low zigzag, and lists of `10^5` days with values up to `10^6`, so that the sums pass `10^9 + 7` many times.

### A longer hand run: ties

Take `a = 2 5 2 5 2`, answer `30`. In the maximum pass the first `5` (day 1) is popped by the second `5` at `i = 3`, with `p = -1`: it owns `(1 + 1) · (3 - 1) = 4` stretches, days `[0..1]`, `[0..2]`, `[1..1]`, `[1..2]`. The second `5` is popped at the end with `p = -1`: `(3 + 1) · (5 - 3) = 8` stretches, all those containing day 3. The `2`s at days 0, 2 and 4 own `1`, `1` and `1`. Sum of maximums: `5 · 4 + 5 · 8 + 2 · 3 = 66`. The counts add to `4 + 8 + 3 = 15 = 5 · 6 / 2`. In the minimum pass, the last `2` (day 4) owns every stretch that contains it, `5 · 1 = 5`; the middle `2` owns `3 · 2 = 6`; the first `2` owns `1 · 2 = 2`; each `5` owns `1`. Sum of minimums: `2 · 13 + 5 · 2 = 36`. The answer is `66 - 36 = 30`.

### Why not compute `max - min` for each element directly?

You might think of one pass that asks, for each day, "how much swing does this day cause?" But a swing needs **two** days, the max and the min, and they are different days. There is no single day to give the swing to. Splitting the sum gives every term one owner: the max day for `+max`, the min day for `-min`. Then each day has a simple question again.

### Testing it yourself: a stress test

Use random lists of 1 to 8 days with values from `0` to `3`, and compare with the brute force. Ties are everywhere, and the "strict on both sides" wrong turn fails quickly. Then use the self-check: print the sum of ownership counts and compare with `n(n + 1) / 2`. For the modular bugs, small tests are useless; run one list of `10^5` random values up to `10^6` against a slow exact version in Python.

### What the stack holds, in words

In the maximum pass, at day `i` the stack holds the days before `i` that are **still the maximum of some stretch ending at `i - 1`**: from bottom to top, the biggest count so far, then the biggest count after it, and so on. Their counts strictly fall. A day leaves the stack when a day at least as big arrives, because from then on every stretch that contains both has the newer day as its owner. So the stack is the list of "days that can still own stretches going to the right". The minimum pass is the same with "smallest" for "biggest".

### Where the big terms come from

Look at which days add the most. A day adds `a[t] · (t - p) · (i - t)`. The middle factor is how far its "kingdom" reaches to the left, the last factor how far to the right. A big count with no bigger count nearby rules a huge kingdom: a peak in the middle of `10^5` days owns about `2.5 · 10^9` stretches. A small count surrounded by bigger ones owns only itself in the maximum pass, but it may own a lot in the minimum pass. The answer is a tug of war between the peaks and the valleys. In a flat list nobody wins: every day owns the same number of stretches in both passes, and the two sums are equal. In a single mountain the peak wins almost everything in the maximum pass, while the two ends share the minimum pass.

### One pass per side, not two

The lesson found the left stops and the right stops with two separate stack passes, and then multiplied. Here one pass gives both, because a pop happens exactly when the right stop arrives, and at that moment the element under the popped one is the left stop. Both ways are `O(n)` and both are correct. The one-pass form is shorter and needs no extra arrays, but it hides the tie rule inside one comparison: popping on `<=` makes the right stop "bigger or equal", and the stack that strictly falls makes the left stop "strictly bigger". If you ever doubt it, write the two-pass version with `left[]` and `right[]` arrays and compare on random small lists. They must agree.

### In each language

- **C++** and **C**: `long long` for the counts and sums, `% MOD` after every multiplication, and `+ MOD` before the last `%`.
- **Java**: the same with `long`. Cast before multiplying: `(long) (t - p) * (i - t)`. Writing `(long) ((t - p) * (i - t))` casts too late, after the `int` product has already wrapped.
- **Python**: exact integers. The reference adds exactly and takes one `%` at the end; that `%` is never negative.
- **JavaScript**: plain numbers for indices and counts (they stay below `2^53`), and `BigInt` for the sums, because `a[t] · count` can pass `2^53` and would lose its last digits.

### How the tests were built

The generator makes lists of several shapes: random values; only three different values, so that ties appear on both the maximum side and the minimum side; a mountain with one peak in the middle, whose peak owns about `n^2 / 4` stretches and breaks a 32-bit count; a valley, the same for the minimum; a rising row; a zigzag of high and low values; and a flat list whose answer is `0`. The big tests have `10^5` days with values up to `10^6`, so the sums pass `10^9 + 7` many times and the reduced sums are in a random order, which catches a negative remainder. The anti tests are the largest lists, where visiting every stretch needs about `5 · 10^9` steps.

### Check yourself

Try these before reading the answers.

- `1 2`: the stretches are `1`, `2`, `1 2`, with swings `0, 0, 1`. The answer is `1`.
- `4 1 4`: three stretches with two or more days, each with swing `3`. The answer is `9`. In the maximum pass the first `4` owns `2` stretches and the second `4` owns `3`; can you list them?
- `5 5 1`: the swings are `0, 0, 0, 0, 4, 4`. The answer is `8`.
- `1 2 3`: a rising row; every stretch's swing is its last value minus its first. The answer is `1 + 1 + 2 = 4`.

If a number disagrees, check the tie rule on the equal values first. Then add up the ownership counts of each pass: they must both equal `n(n + 1) / 2`, which is `3` for two days and `6` for three days.

### Interview follow-ups

- "Only the sum of maximums." Drop the second pass.
- "Count the stretches whose swing is at most `K`." Different tool: two pointers with the next chapter's deques.
- "The sum of `max · min` over all stretches." It does not split into two sums, so the contribution trick alone does not work. A good question to think about.
- "Print the answer exactly, without the modulo." With our limits it fits in a 64-bit integer (at most about `5 · 10^15`). With counts up to `10^9` and `10^6` days it would not, and you would need `__int128` in C++ or big integers.

**Reflection links a new idea to an old one: the lesson summed subarray minimums by giving each subarray to one owner; here `max - min` splits into two such sums, the same stack with flipped comparisons does both, and the only new care is the modular subtraction.**
