## Problem

**We get the price of a cycle at `n` shops. We must find the second lowest distinct price, the lowest price that is strictly higher than the lowest one, or say `NONE` if every shop asks the same price. We do it in one walk with two variables, inside a function `secondLowest(a)`.**

```text
Input                                   Output
9                                       280
450 320 999 320 275 610 300 275 280
```

The lowest price is `275`, and two shops ask it. The prices strictly above `275` are `450`, `320`, `999`, `610`, `300` and `280`. The lowest of those is `280`, so the answer is `280`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. In a "second best" problem the most important question is what a repeat means: is the second shop with the lowest price the "second lowest"? Here the answer is no, and that one answer shapes the whole loop.

Let's break the statement into its **key parts**:

- We get `n`, the **number of shops**, and then `n` **prices**.
- We compare **values, not shops**. A price that appears at many shops is still one price.
- The answer is the **second lowest distinct price**: the smallest price that is **strictly bigger** than the smallest price.
- If no such price exists, the function returns **`-1`** and the harness prints **`NONE`**.
- The problem asks for **one walk** and **two variables**. This is the "two things in one walk" idea from the lesson, turned upside down: there we found the second largest, here the second smallest.

Before any logic, let's write the shape of the code we will fill in:

```cpp
long long secondLowest(const vector<long long>& a) {
    long long first = ..., second = ...;
    for (int i = 0; i < (int)a.size(); i++) {
        long long x = a[i];
        // update first and second
    }
    // no second lowest price: return -1
    return second;
}
```

We don't know the updates yet. But we know what goes in (the prices), what comes out (one price or `-1`), and that the whole job is to keep `first` and `second` true after every step.

### Questions about the prices

- Can the list be empty? **No**. There is at least 1 shop.
- How long can it be? **Up to 10^5 shops.**
- How big is a price? **From 1 to 10^9.** It fits in `int`, but we keep it in `long long` / `long` so that the starting value `LLONG_MAX` has the same type.
- Can a price be 0 or negative? **No**. Every price is at least `1`. Remember this: it will explain one of the wrong solutions.
- Can prices repeat? **Yes**, many times. This is the heart of the problem.
- Are the prices sorted? **No**. Any order is possible, and we will not sort (sorting is a later chapter).

### Questions about the answer

- What does "distinct" mean here? **Different value.** For `3 3 4` the lowest is `3`, and the second lowest distinct price is `4`, not the second `3`.
- When is there no answer? **When every price is the same**, and that includes a single shop.
- What do we return then? **`-1`.** A real price is at least `1`, so `-1` can never be mistaken for a price. The harness turns it into the word `NONE`.

### Questions about the walk

- Must it be one walk? **That is the goal.** A two-walk answer is also correct, and we will see it as the brute force.
- How much extra memory? **Two variables.** No second array.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
450 320 999 320 275 610 300 275 280   ->  280
```

**Why this example?** It has everything that can happen during the walk: a new lowest price arrives three times, a repeat of the lowest price arrives twice (`320`, then `275`), prices that are too big arrive (`999`, `610`), and two prices land **between** the lowest and the second lowest (`300`, then `280`). If our updates handle this one, they handle the four cases.

```text
42 42 42   ->  NONE
```

**Why this example?** Every price is the same. The lowest price is `42`, and nothing is strictly higher. A loop that treats a repeat as a new price answers `42` here, which is wrong.

```text
5 6 7 8 9   ->  6
```

**Why this example?** The lowest price comes **first**, and no new lowest price ever arrives after it. So the answer can only be found by the "between" case. A loop that only updates `second` when a new lowest price arrives answers `NONE` here.

```text
9 8 7 6 5   ->  6
```

**Why this example?** The opposite order. Every price is a new lowest, and each time the old lowest moves down to second place. Here the "between" case never fires, so this example tests the move-down step on its own.

We will use the first example for our hand run, and the other three to check our edge cases.

Some observations:

- At any moment of the walk we only need **two numbers**: the lowest price seen so far, and the lowest price seen so far that is strictly above it. Everything else we have seen can be forgotten.
- A new price `x` can relate to these two numbers in only a few ways: it is below `first`, equal to `first`, between `first` and `second`, or at least `second`.
- This is the mirror of the lesson's second largest. Every `>` there becomes `<` here, and the starting value `LLONG_MIN` becomes `LLONG_MAX`.

### Brute force

The most direct idea uses **two walks**. Walk 1 finds the lowest price `low`. Walk 2 looks only at prices strictly above `low`, and keeps the smallest of them. If walk 2 finds nothing, the answer is `NONE`.

```python
low = a[0]
for x in a:
    if x < low:
        low = x
best = None
for x in a:
    if x > low and (best is None or x < best):
        best = x
print("NONE" if best is None else best)
```

This is correct, and it is a good first answer in an interview because each walk does one simple job. Walk 1 is the lesson's minimum. Walk 2 is a minimum with a filter: the test `x > low` throws away the lowest price and all its repeats, which is exactly what "distinct" asks for. It is also fast: `O(n)` time, two passes.

Its weak point is that it reads the array twice. That is fine for an array in memory, but some problems give the numbers one at a time (a stream of prices from a website, or input too large to keep), and then a second walk is not possible. The problem also asks us to practise the two-variable walk. Let's build it.

### Optimal

We keep two variables during **one** walk:

- `first`: the lowest price seen so far;
- `second`: the lowest price seen so far that is **strictly above** `first`.

Both start at `LLONG_MAX` (Java `Long.MAX_VALUE`; in our Python reference `sys.maxsize`, which is the same number). Any real price is smaller, so the first real price always replaces `first`. We call this starting value `NO_PRICE`: "nothing here yet".

For each price `x`, there are three cases:

1. **`x < first`**: a new lowest price. The old `first` is not thrown away: it is now the lowest price strictly above the new one, so it **moves down** to `second`. Then `first = x`.
2. **`x > first` and `x < second`**: `x` lands between the two. It does not change the lowest, but it is a better second. So `second = x`.
3. **Anything else**: `x == first` (a repeat of the lowest price, not a new value) or `x >= second` (too big to matter). Nothing changes.

```python
def second_lowest(a):
    first = NO_PRICE
    second = NO_PRICE
    for i in range(len(a)):
        x = a[i]
        if x < first:
            second = first
            first = x
        elif x > first and x < second:
            second = x
    if second == NO_PRICE:
        return -1
    return second
```

At the end, if `second` still holds `NO_PRICE`, no price was ever strictly above the lowest one, so we return `-1`.

Why is this right? After every step, `first` is the smallest price seen so far, and `second` is the smallest seen price that is strictly above `first`. Each case keeps this true: in case 1 the old `first` was smaller than everything else we had seen, so it is the new second; in case 2 `x` beats the old `second` and is still above `first`; in case 3 a repeat or a big price cannot change either answer. When the walk ends, "seen so far" means "all prices", so `second` is the answer.

Let's run it by hand on `450 320 999 320 275 610 300 275 280`, starting from index 0. `first` and `second` both start at `NO_PRICE`.

- `i = 0`, `x = 450`: `450 < first`. Case 1. `second = NO_PRICE`, `first = 450`.
- `i = 1`, `x = 320`: `320 < 450`. Case 1. `second = 450`, `first = 320`.
- `i = 2`, `x = 999`: not below `320`, and not below `450`. Case 3. No change.
- `i = 3`, `x = 320`: equal to `first`. Case 3. No change. This is the repeat that must not count.
- `i = 4`, `x = 275`: `275 < 320`. Case 1. `second = 320`, `first = 275`.
- `i = 5`, `x = 610`: above `275` but not below `320`. Case 3. No change.
- `i = 6`, `x = 300`: above `275` and below `320`. Case 2. `second = 300`.
- `i = 7`, `x = 275`: equal to `first`. Case 3. No change.
- `i = 8`, `x = 280`: above `275` and below `300`. Case 2. `second = 280`.

The walk ends with `first = 275` and `second = 280`. `second` is not `NO_PRICE`, so we return `280`, the expected output.

Now let's check the other examples quickly.

For `42 42 42`: the first `42` is case 1, so `first = 42` and `second = NO_PRICE`. The next two `42`s are equal to `first`: case 3. The walk ends with `second = NO_PRICE`, so we return `-1` and the harness prints `NONE`.

For `5 6 7 8 9`: `5` is case 1. `6` is case 2 (`5 < 6 < NO_PRICE`), so `second = 6`. Then `7`, `8` and `9` are all at least `6`: case 3. The answer is `6`.

For `9 8 7 6 5`: every price is case 1. After the walk `first = 5` and `second = 6`, because `6` moved down when `5` arrived. The answer is `6`.

There are three wrong turns worth seeing, one for each line of the loop.

**Wrong turn 1: starting `second` at 0.** In the maximum problems of the lesson people start at 0 by habit. Suppose we start `first = a[0]` and `second = 0`, and walk from `i = 1`. Now case 2 asks `x < second`, which is `x < 0`, and no price is below 0, because every price is at least `1`. So case 2 can never fire. `second` changes only in case 1, when a new lowest price arrives. For `5 6 7 8 9` no new lowest price ever arrives, so `second` stays `0` and the function returns `0`, a price that no shop asked. **Lesson: the starting value must lose to every real value. For a minimum that means the biggest possible number, not 0.**

**Wrong turn 2: using `x <= first`.** It looks harmless: "if `x` is as low as the lowest, update". But for a repeat it moves the old `first` down to `second`, and the old `first` is the same price. For `42 42 42` the second `42` sets `second = 42`, and the answer becomes `42`. On our sample, the second `275` makes `second = 275`, and the walk ends with the answer `275`. **Lesson: a repeat is not a new value. When the problem says distinct, the equal case must change nothing.**

**Wrong turn 3: forgetting case 2.** Some people write only case 1: "when a new lowest price arrives, the old one becomes second". That handles `9 8 7 6 5`, but on our sample it misses `300` and `280`, which land between `first` and `second` without being a new lowest. The walk ends with `second = 320`, the wrong answer. For `5 6 7 8 9` it never moves `second` at all and prints `NONE`. **Lesson: list every place a new value can fall relative to your two variables, and make sure each one is handled.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do both `first` and `second` start at `NO_PRICE` (`LLONG_MAX`, `Long.MAX_VALUE`)? Yes.
- In case 1, does the old `first` move to `second` **before** `first` changes? Yes. If we wrote `first = x` first, the old value would be lost.
- Does case 1 use strict `<`, so that a repeat goes to case 3? Yes.
- Does case 2 check both `x > first` and `x < second`? Yes. `x > first` keeps repeats of the lowest out, `x < second` keeps only improvements.
- Do we return `-1` when `second` is still `NO_PRICE`? Yes, and the harness prints `NONE`.
- Is there exactly one walk? Yes.

[[code-tabs]]

The C and C++ versions use `LLONG_MAX` from `<climits>` / `<limits.h>`. Java uses `Long.MAX_VALUE`, and JavaScript uses `Infinity`, which is bigger than every number. Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each time `first` or `second` changes, and which case made it change.

[[visual:second-lowest-dry-run]]

### What is the time complexity?

The loop looks at each price once and does at most three comparisons, so the time complexity is `O(n)`. The two-walk brute force is also `O(n)`, with about twice the reading. Sorting the prices first would cost `O(n log n)`, which is slower and not needed.

### What is the space complexity?

`O(1)` extra: `first`, `second`, `x` and the loop index. We never copy the array.

### Interesting observations

- The answer depends only on the **set of values**, not on how many shops ask each one. Adding a third shop with price `275` changes nothing.
- The answer does **not** depend on the order of the prices. Our walk gives the same result for any order, even though `first` and `second` take different paths on the way.
- Case 1 and case 2 never happen for the same `x`, so `else if` is right here. Compare this with counting problems, where two independent tests need two separate `if`s.
- With `second_lowest` written, the second highest is the same code with every comparison flipped and `LLONG_MIN` as the start. Writing one from the other is a good check that you understood both.
- The sentinel `-1` works only because prices are at least `1`. If prices could be negative, we would need a separate flag or a different way to say "none".

### Common mistakes

- Starting `second` at `0`, which no price can beat in a minimum problem.
- Using `x <= first`, which lets a repeat of the lowest price become the second.
- Forgetting the "between" case, which misses prices that are not a new lowest.
- Setting `first = x` before `second = first`, which copies the new value into both.
- Printing `second` without checking `NO_PRICE`, which prints `9223372036854775807` for `42 42 42`.

### Edge cases our tests check

One shop, two shops, every price equal (short and long lists), the extreme prices `1` and `10^9`, prices that only go down, prices that only go up, the lowest price first and repeated many times, two prices landing between `first` and `second`, prices of only `1` and `2`, and lists of up to `100000` prices.

### Interview follow-ups

- "Print the third lowest distinct price." Add a third variable. Case 1 shifts both down (`third = second`, `second = first`), and there are now two "between" cases. For a general `k` this gets messy, and a later chapter uses a heap or sorting.
- "Also print at which shop the second lowest price is." Keep the index next to the value, the way the lesson keeps the index of the maximum.
- "Find the lowest and the highest distinct prices and the second of each, in one walk." Run both pairs of variables in the same loop; each pair has its own three cases.
- "The prices arrive one by one from a website." Our one-walk version works as it is, because it never needs to look back.

**Reflection: two variables in one walk are only correct if every way a new value can fall is handled, so before coding, list the cases (below, equal, between, above) and decide for each one what changes.**
