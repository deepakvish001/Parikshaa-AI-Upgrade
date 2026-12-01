## Problem

**Day `k` is a settle day if there are days `i < j < k` with `a[i] < a[k] < a[j]`: a low, then a peak, then a price strictly between them. Print the first settle day, or `-1`. Do it in one pass with a stack of possible peaks.**

```text
Input           Output
2               4
5               -1
3 6 2 5 4
3
5 4 3
```

In `3 6 2 5 4`, day 4 (price `5`) sits between the low `3` of day 1 and the peak `6` of day 2. In `5 4 3` the price only falls, so no day settles.

## Understand The Problem

Let's not jump to code. Three days are involved, in a fixed order, with a fixed shape: low, high, middle. Checking all triples is easy to write and far too slow. The trick is to see that for each later day only a little information about the past matters, and that a stack can keep exactly that information.

> **Note:** In an interview, for any "pattern of three" question, ask two things first: "must the days be in this order?" and "are the comparisons strict?". Here the order is `i < j < k`, the values must satisfy `a[i] < a[k] < a[j]`, and both signs are strict.

Let's break the statement into its **key parts**:

- We look for three days **in order**: `i` before `j` before `k`.
- The prices must satisfy **`a[i] < a[k] < a[j]`**: the last price is between the first two, the first one lowest.
- Both comparisons are **strict**: equal prices do not make a pattern.
- We want the **first** day `k` that has such `i` and `j`, counted **from 1**.
- If no day works, we print **`-1`**.
- Several price lists come in one input, with at most `10^5` days in all.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int firstSettleDay(const vector<int>& a) {
    // walk the days in order
    // a stack of days that could still be the peak j for a later day
    // for each peak, the lowest price before it
    // the first day k that fits between some peak and its low is the answer
}
```

We don't know every line yet. But we know it is one pass from left to right, because we want the **first** `k`, and the answer for day `k` only depends on the days before it.

### Questions about the input

- Can a list be shorter than 3 days? **Yes.** Then the answer is `-1`.
- Can prices repeat? **Yes**, and repeats never help, because both signs are strict.
- How big is a price? **From 1 to `10^6`.** We only compare prices.
- How many days? **Up to `10^5`** in all lists together.

### Questions about the pattern

- Must `i`, `j`, `k` be next to each other? **No.** Any days in that order.
- For a fixed peak `j`, which low `i` is best? **The lowest price before `j`.** If any low works, the lowest one works too.
- Do we need to print `i` and `j`? **No**, only `k`. So for each peak, we only need one number: the lowest price before it.

> **Note:** The second answer shrinks the problem. A peak `j` is described by just two numbers: its price `a[j]`, and `low[j]`, the lowest price before it. Day `k` settles if some peak has `low[j] < a[k] < a[j]`: the price `a[k]` falls inside the open interval `(low[j], a[j])`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. Days count from 1 in the answers and in the text.

```text
a = 3 6 2 5 4        ->   4
```

**Why this example?** It is sample 1. The peak is day 2 (`6`), its low is day 1 (`3`), and day 4 (`5`) is the first price inside `(3, 6)`. Day 3 (`2`) is not inside: it is below the low. Day 5 (`4`) would also settle, but we want the first one.

```text
a = 5 1 3            ->   -1
```

**Why this example?** It looks like a pattern: there is a `1` that is lower than `3`, and a `5` that is higher. But the `1` comes **after** the `5`. The low must come **before** the peak. So the low of the peak `5` is "nothing", and `3` does not settle. A method that uses "the lowest price so far" instead of "the lowest price before the peak" gets this wrong.

```text
a = 2 5 2 5 2        ->   -1
```

**Why this example?** Equal prices. The `2` on day 3 is not **above** the low `2` of day 1, and the `5` on day 4 is not **below** the peak `5` of day 2. With non-strict signs, day 3 would settle. With the strict signs of the statement, nothing does.

And one more: `2 5 1 3` gives `4`. The peak for day 4 is day 2 (`5`), two days back. The day right before, `1`, is lower than `3`, so it cannot be the peak. A method that only looks at the previous day as the peak misses this.

Some observations:

- For each peak `j`, only `a[j]` and `low[j]` matter.
- Day `k` settles if some earlier peak has `low[j] < a[k] < a[j]`.
- A later peak has a lower-or-equal low: `low[j]` can only go down as `j` moves right, because more days come before it.

### Brute force

The truest brute force tries every triple: for each `k`, every `j < k`, every `i < j`. That is `O(n^3)`, fine for 30 days and useless for more.

A better slow idea uses the observation about lows. For each `k`, scan `j` from the first day, and keep the lowest price seen before `j` as we go:

```python
for k in range(n):
    lowest = INF
    for j in range(k):
        if lowest < a[k] < a[j]:
            return k + 1
        lowest = min(lowest, a[j])
```

This is `O(n^2)`. When a settle day comes early, it is fast. But when the answer is late or `-1`, it scans everything. A list with no settle day at all and `10^5` days needs about `5 · 10^9` steps.

### Optimal

Walk `k` from left to right, and keep a **stack of possible peaks**: days `j` that could still be the peak for some later day. For each of them, remember `low[j]`.

When day `k` arrives:

1. **Pop the peaks that are not above `a[k]`.** While the top has `a[top] ≤ a[k]`, pop it.
2. **Check the top.** If the stack is not empty and `low[top] < a[k]`, then `low[top] < a[k] < a[top]`: day `k` settles. Return `k + 1` (days count from 1).
3. **Push day `k`** as a new possible peak, with `low[k]` = the lowest price before day `k`. Then update the lowest price.

```python
for k in range(n):
    while stack and a[stack[-1]] <= a[k]:
        stack.pop()
    if stack and low[stack[-1]] < a[k]:
        return k + 1
    low[k] = lowest
    stack.append(k)
    lowest = min(lowest, a[k])
```

There are two claims to check.

**Claim 1: popping never loses a pattern.** We pop a peak `j` when `a[j] ≤ a[k]`. Could `j` be the peak for some later day `m`? Then `low[j] < a[m] < a[j]`. But day `k` would be a peak for `m` too: `a[m] < a[j] ≤ a[k]`, and `low[k] ≤ low[j] < a[m]`, because every day before `j` is also before `k`. So `k` is at least as good a peak as `j` for every later day. We lose nothing by forgetting `j`, as long as `k` goes on the stack, and it does.

**Claim 2: checking only the top is enough.** After the pops, every peak on the stack has a price **above** `a[k]`: the prices strictly fall from bottom to top, and the top is above `a[k]`. So the right half of the test, `a[k] < a[j]`, holds for all of them. For the left half, `low[j] < a[k]`, we want the peak with the **smallest** low. Lows only go down as `j` moves right, and the top is the latest day on the stack. So the top has the smallest low. If the top fails, every peak fails.

Together: at each day `k`, the check is exactly "is there a peak `j < k` with `low[j] < a[k] < a[j]`?". The first `k` where it says yes is the answer.

Let's run it by hand on `3 6 2 5 4`. The stack shows days (counting from 1) with their price and their low, as `day:price/low`.

```text
day  price  what happens                                    stack after          lowest after
1    3      stack empty: no peak; push 1 (low = none)       1:3/-                3
2    6      pop 1 (3 <= 6); stack empty; push 2 (low 3)     2:6/3                3
3    2      6 > 2 stays; low 3 < 2? no; push 3 (low 3)      2:6/3 3:2/3          2
4    5      pop 3 (2 <= 5); top 2: 6 > 5 and low 3 < 5      found: day 4
```

Day 4 settles with peak day 2 and its low `3`. Notice day 3: it went on the stack as a possible peak with low `3`, and day 4 popped it, because a price of `2` can never be a peak above `5`.

And on `5 1 3`:

```text
day  price  what happens                                    stack after          lowest after
1    5      push 1 (low = none)                             1:5/-                5
2    1      5 > 1 stays; low none < 1? no; push 2 (low 5)   1:5/- 2:1/5          1
3    3      pop 2 (1 <= 3); top 1: 5 > 3, low none < 3? no  1:5/- 3:3/1          1
end         no day settled                                  answer -1
```

The peak `5` keeps its low "none" forever, even after the price `1` appears. That is exactly the rule "the low must come before the peak".

> **Note:** The low of a day is fixed the moment the day is pushed. It is the lowest price **before** that day, and later prices never change it. So we store `low[k]` first and only then update `lowest` with `a[k]`: the code says exactly what the rule says.

#### A wrong turn: the lowest price so far

A short version keeps only one number, the lowest price before day `k`, and checks `lowest < a[k] < a[top]`. On `5 1 3` it answers `3`: `1 < 3 < 5`. But the `1` came after the `5`. **Lesson: when a pattern has an order, every piece of information must respect it. "The lowest so far" is not "the lowest before the peak".**

#### A wrong turn: `<=` instead of `<`

Writing `low[top] <= a[k]` lets a price equal to the low settle. On `2 5 2` it answers `3`, but `2 < 2` is false. **Lesson: read the inequality in the statement once more before typing it. Strict and non-strict are different problems.**

#### A wrong turn: only the day before

Another short version only tries `j = k - 1` as the peak. On `2 5 1 3` it never sees the peak `5` from day 4, because day 3 (`1`) stands in between. **Lesson: the peak can be anywhere before `k`. That is why we need a stack, not one variable.**

#### A wrong turn: the famous right-to-left method

There is a well-known way to decide **whether** a pattern exists at all: walk from right to left with a stack, keeping the best "middle" value seen so far. It answers "yes" or "no" correctly, but it finds the pattern by its **first** day `i`, not by its last day `k`. Turning it into "the smallest `k`" is not easy. **Lesson: the question "which one first?" decides the direction of the walk. We want the first `k`, so we walk left to right and stop at the first `k` that works.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we pop while `a[top] <= a[k]`? Yes: a peak must be strictly above `a[k]`.
- Do we check `low[top] < a[k]`, strictly? Yes.
- Do we return `k + 1`, counting from 1? Yes.
- Do we set `low[k]` before updating `lowest`? Yes, as the note above says.
- Does `lowest` start above every price, so that the first day has no low? Yes: `10^9` (or `INT_MAX`).
- Does each list start with an empty stack? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: peaks are pushed with their lows, peaks that are not high enough are popped, and the first day inside a peak's interval stops the walk.

[[visual:mandi-pattern-dry-run]]

### What is the time complexity?

Each day is pushed at most once and popped at most once, and we may stop early. So the time complexity is `O(n)` per list and `O(N)` in all, `N ≤ 10^5`: about `2 · 10^5` stack moves, against `5 · 10^9` steps for the slow scan on a list with no settle day.

### What is the space complexity?

The stack and the `low` array hold at most `n` numbers each: `O(n)`.

### Interesting observations

- The stack always has strictly falling prices from bottom to top, and non-increasing lows from bottom to top. Two sorted lists, kept with one pop rule.
- A list with no settle day has a striking shape: before its highest price, every price is above every price after it, and the same holds inside each of the two parts. Our generator builds such lists on purpose, because they make the slow scan run to the end.
- If the prices never fall, there is never a peak above `a[k]`, so the answer is `-1`. If they never rise, there is never a low below `a[k]`, so the answer is also `-1`.
- The answer, when it exists, is at least `3`.
- We may stop at the first settle day, so a list where it comes early costs almost nothing. The worst case is a long list with a late answer or none.

### Common mistakes

- Using the lowest price so far instead of the lowest price before the peak.
- `<=` in the pattern check, `low[top] <= a[k]`: a price equal to the low settles.
- Only looking at the previous day as the peak.
- Returning the 0-based index instead of the day number.
- Popping only peaks strictly below `a[k]` (`<` instead of `<=`): an equal peak stays on top, and the check `low[top] < a[k]` passes although `a[k] < a[top]` is false. `1 5 5` would answer `3`.
- Forgetting to reset the stack and `lowest` for a new list.

### Edge cases our tests check

Lists of 1 and 2 days, the smallest pattern `1 3 2`, a low after the peak (`5 1 3`), equal prices at the low and at the peak, a peak several days back, prices that only rise or only fall, a valley, only three different prices, `10^4` short lists in one input, and long lists of `10^5` days with no settle day or with the settle day at the very end.

### A longer hand run: three small changes

Take `a = 6 2 9 4 3 8`. Day 1 (`6`) is pushed with no low. Day 2 (`2`) stays above it on the stack, with low `6`. Day 3 (`9`) pops both and is pushed with low `2`. Day 4 (`4`): the top is day 3, `9 > 4` and `2 < 4`, so day 4 settles, with peak `9` and low `2`.

Now change day 4 to `1`: `a = 6 2 9 1 3 8`. Day 4 (`1`) is below the low `2`, so it fails the check and is pushed with low `2`. Day 5 (`3`) pops it, because `1 ≤ 3`. The top is day 3 again: `9 > 3` and `2 < 3`, so day 5 settles.

One more change: `a = 6 2 9 1 1 8`. Day 5 (`1`) pops day 4 (an equal price is not a peak above it), fails the check against day 3 (`2 < 1` is false), and is pushed with low `1`. Day 6 (`8`) pops day 5, and the top is day 3: `9 > 8` and `2 < 8`. Day 6 settles. Follow all three on paper: they use every line of the loop.

### Why is the slow idea so slow?

The slow scan restarts at day 1 for every `k`. When a settle day exists early, it stops soon, so random tests do not hurt it. The anti tests are lists with **no** settle day (or one only at the very end). Then every `k` scans all earlier days: about `n^2 / 2 = 5 · 10^9` checks for `10^5` days. The stack never looks at a day twice: a popped peak is gone for good, because a better peak has replaced it. On the anti tests the stack version runs through all `10^5` days and still finishes in a few milliseconds in C++ and well under a second in Python.

### Testing it yourself: a stress test

Make random lists of 1 to 8 days with prices from `1` to `4`, and compare with the triple loop. Equal prices are common, so the `<=` wrong turn fails fast, and lows after peaks are common, so the "lowest so far" wrong turn fails fast too. Then make lists with no settle day (with the generator's method) of `10^5` days to test the speed.

### How the tests were built

Besides random lists, the generator builds lists with **no** settle day: it puts the highest price at a random place, gives the days before it the next biggest prices and the days after it the smallest ones, and repeats this inside each part. Such a list can never have `a[i] < a[k] < a[j]`. A "late" list is one of those with one extra day at the end that completes a pattern, so the answer is the very last day. There are also lists that only rise, only fall, a valley, and lists of only three prices.

### In each language

- **C++** and **Java**: `int` is enough for prices and days. Return from inside the loop as soon as a day settles.
- **C**: two arrays, `low_before` and `st`, sized for `10^5`; the stack is reset with `top = -1` at every list.
- **Python**: a list as the stack and a list for `low`. Return early; on the anti tests the loop runs to the end, about `10^5` steps per list, which is fast.
- **JavaScript**: `Int32Array` for `low` and the stack, and the largest `int` value as the starting `lowest`.

### A picture: every peak is a window

Think of each peak on the stack as a **window** of prices: the open interval `(low[j], a[j])`. Day `k` settles if its price falls into some window. On `3 6 2 5 4`, just before day 4, the stack holds two windows:

```text
day 2: window (3, 6)      prices 4 and 5 fall inside
day 3: window (3, 2)      empty: a peak below its own low
price of day 4: 5
```

The window of day 3 is empty, because its price `2` is below its low `3`. It can never catch anything, and day 4 pops it anyway. The window of day 2 catches `5`.

Going up the stack, the windows' top edges strictly fall and their bottom edges never rise. After popping every window whose top edge is not above `a[k]`, all the remaining windows reach above `a[k]`, and the top one reaches lowest at the bottom. So if any window catches `a[k]`, the top one does. That is Claim 2 again, as a picture.

### What the stack holds, in words

At day `k`, the stack holds the days before `k` that are **not beaten** as peaks: no later day before `k` is at least as high. They are exactly the days that are higher than every day after them, up to `k - 1`. Each one could still be the peak for some future price, and no other day could do better than all of them together. A day leaves the stack when a day at least as high arrives, because the newcomer has a window at least as wide on both sides.

### Check yourself

Work these out with the stack before reading the answers.

- `1 3 2`: the smallest pattern. Day 3 (`2`) is inside the window `(1, 3)` of day 2. The answer is `3`.
- `3 1 4 2`: day 3 (`4`) pops days 1 and 2 and opens the window `(1, 4)`. Day 4 (`2`) is inside it. The answer is `4`.
- `1 2 3 4`: every day pops the one before it, and no window ever reaches above the newcomer. The answer is `-1`.
- `4 4 6 5 5`: day 2 pops day 1 (equal prices), and its window is `(4, 4)`, empty. Day 3 (`6`) pops it and opens `(4, 6)`. Day 4 (`5`) is inside. The answer is `4`, not `5`: we want the first day.

If a number disagrees, check the equal prices first, and then check that each window's low comes from the days **before** its peak.

### Why can we stop at the first yes?

The check at day `k` uses only days before `k`, and it is exact: it says yes if and only if day `k` settles. So the first `k` where it says yes is the first settle day, and nothing after it can change that. This is different from many stack problems where the answer for an element is found later, when some other element pops it. Here the answer for day `k` is decided **at** day `k`, by looking back. That makes the early `return` safe, and it also means we never need the days after the answer, which is why a list with an early settle day costs almost nothing.

### The same idea elsewhere

"Describe each candidate by a couple of numbers, then throw away candidates that are beaten on every number" is a pattern you will meet again. Here a peak is described by its price and its low, and a newer day at least as high beats an older one on both. In the lesson's "next greater" stack, the candidates were described by one number, their value. Later chapters use the same trick with deques for windows, and with sorted lists of pairs in geometry and scheduling. Whenever you keep a list of candidates, ask: "when is one candidate never better than another, for every future question?" Those are the ones to pop.

### Interview follow-ups

- "Just say if a pattern exists." The same code, returning `true` instead of `k + 1`. Or the right-to-left method.
- "Print `i`, `j` and `k`." Keep the index of the lowest price before each peak, not only its value.
- "Count all settle days." Do not stop at the first one; every day that passes the check is a settle day, because the check is exact for each day.
- "The pattern `a[i] < a[j] < a[k]` (three rising prices)." Much easier: keep the smallest price so far and the smallest "second" price so far.

**Reflection links a new idea to an old one: the lesson's stack kept elements waiting for a bigger one; here each element on the stack carries one more number, the lowest price before it, and the pop rule "a newer day at least as high replaces you" is the same domination idea that made the lesson's stack fast.**
