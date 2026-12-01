## Problem

**Amounts are written one by one on a page. After each new line, if the newest lines still on the page add up to exactly 0, they are all struck off. Print the number of strike-offs, the number of lines left, and the lines left.**

```text
Input                      Output
7                          2 2
50 20 -20 30 -80 40 -15    40 -15
```

After `-20`, the lines `20 -20` are struck off. After `-80`, the page is `50 30 -80`, which adds up to 0, so it is struck off too. Then `40` and `-15` stay. Nothing after them brings the page back to 0, so they are the lines left.

## Understand The Problem

This is a revision problem, so the statement talks about a kirana diary, not about stacks or prefix sums. Let's read it carefully and find the two ideas inside before we write code.

Let's break the statement into its **key parts**:

- Lines arrive **one at a time**, and Gupta ji checks **after every line**.
- Only the **bottom** of the page matters: the new line together with lines **just above it**.
- The run must add up to **exactly 0**, and the lines must still be **on the page**. Struck-off lines never come back.
- A strike-off removes the **newest** lines. The oldest lines are only touched when everything after them goes too.
- We print **two counts** and then the **lines left**, oldest first. If nothing is left, only the counts.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int strikeOff(const vector<int>& a, vector<int>& kept) {
    // return the number of strike-offs; kept = the lines left on the page, oldest first
}
```

We don't know the body yet. But we know the input, the output and their types.

### Questions about the input

- Can an amount be 0? **No.** So a single line never adds up to 0 by itself; every run has at least two lines.
- Can a payment come before any credit? **Yes.** The page can start with a negative amount.
- Can the same amount appear many times? **Yes.**
- Can a run that adds up to 0 include a line written long ago? **Yes**, as long as every line between it and the new line is still on the page.
- Is the page checked only after the last line? **No.** After every line. A run that would add up to 0 later, with more lines, is not struck off early; but a run is struck off the moment it reaches 0, and its lines can no longer join a bigger run.

### Questions about the numbers

- How big can a sum of lines get? **`10^5` lines of `10^5` = `10^{10}`.** That does not fit in 32 bits.
- How many strike-offs can there be? **At most `n / 2`**, because each one removes at least two lines.

### Questions about the output

- What if the page ends empty? **Print `r 0` and nothing else.**
- In what order are the lines left printed? **Oldest first**, the order in the diary.

> **Note:** The statement says "if several runs add up to 0, strike off the shortest". That rule is there to make the problem precise, but we will prove that there is never more than one such run. Knowing why is the key to the fast solution.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at what the page looks like over time.

**Observation 1: the page is a stack.** New lines go on the bottom of the page. A strike-off always removes a run that ends with the newest line, so it removes the newest lines and nothing older than they are. "Add at one end, remove from the same end" is the stack's order. The lesson's table said it too: "the most recent one" points to a stack.

**Observation 2: a run that adds up to 0 is two equal running sums.** Write the running sums of the page: `P[0] = 0` for the empty page, and `P[t]` = the sum of the first `t` lines still on the page. The lines after the first `t`, together with a new line `v`, add up to 0 exactly when

```text
P[t] = P[m] + v      (m = lines on the page before v)
```

So the question "does some run at the bottom add up to 0?" becomes "has the new running sum appeared before on this page?" That is a **hash map** question, answered in `O(1)`.

**Observation 3: the running sums on the page are all different.** This is why there is at most one run. Suppose all the sums `P[0], ..., P[m]` on the page are different. A new line `v` gives the sum `p = P[m] + v`.

- If `p` is new, we push `v`, and the sums are still all different.
- If `p` equals some `P[t]`, it equals **only one** of them, because they are all different. So exactly one run adds up to 0. We strike off the lines after `t`, and the page goes back to `P[0], ..., P[t]`, which are still all different.

It starts true (the empty page has one sum, 0), and every step keeps it true. So the "shortest run" rule never has to choose.

Let's look at three examples before we look for speed.

```text
50 20 -20 30 -80 40 -15   ->  2 2 / 40 -15
```

**Why this example?** It is our first sample. The first strike-off is a simple pair, `20 -20`. The second one, `50 30 -80`, is three lines long and includes `50`, written long before. A solution that only cancels touching pairs strikes off the first run and misses the second.

```text
10 -10 10 -5 -5   ->  2 0
```

**Why this example?** It is our second sample. The running sum `10` appears, disappears with the first strike-off, and then appears again from the second `10`. If the program still remembers the old `10` from before the strike-off, the second `10` "matches" a line that is gone. The answer is two strike-offs and an empty page, so only `2 0` is printed.

```text
1 2 3 -3 -2 -1   ->  3 0
```

**Why this example?** Runs inside runs. `3 -3` goes first, then `2 -2`, then `1 -1`. Each payment matches the credit that is on top **at that moment**, which shows again why the page is a stack.

### Brute force

The first idea follows Gupta ji exactly: after writing a line, add up the page from the bottom, one line at a time, and stop at the first 0.

```python
page.append(v)
s = 0
for t in range(len(page) - 1, -1, -1):
    s += page[t]
    if s == 0:
        del page[t:]
        strikes += 1
        break
```

It is correct, because the first 0 from the bottom is the shortest run, and it is our `brute.py`. But think of a diary where nothing ever adds up to 0, for example only credits. Then every new line scans the whole page, and the page keeps growing: `1 + 2 + ... + n ≈ n^2 / 2` steps. For `n = 10^5` that is `5 · 10^9`. Our anti tests have `10^5` credits, and this idea gets TLE.

**Lesson: the scan recomputes sums it has already computed for the previous line. Running sums remember them, and a hash map finds a match without a scan.**

### Optimal

We combine a **stack** (the page) with **running sums in a hash map** (to find a zero run in `O(1)`).

Keep three things:

- `kept`: the amounts on the page, a stack, oldest at the bottom;
- `pre`: the running sums, `pre[0] = 0` and `pre[t]` = sum of the first `t` kept lines; `pre` always has one more entry than `kept`;
- `where`: a hash map from each running sum on the page to its index in `pre`.

For each new amount `v`:

1. Compute `p = pre[top] + v`.
2. If `p` is in `where`, say at index `t`: the lines after `t`, together with `v`, add up to 0. Pop `kept` and `pre` until `pre` has `t + 1` entries, and **delete each popped sum from `where`**. Count one strike-off. The line `v` is never pushed: it is struck off together with the others.
3. Otherwise push `v` on `kept`, push `p` on `pre`, and store `where[p]`.

```python
p = pre[-1] + v
if p in where:
    t = where[p]
    while len(pre) - 1 > t:
        del where[pre.pop()]
        kept.pop()
    strikes += 1
else:
    kept.append(v)
    pre.append(p)
    where[p] = len(pre) - 1
```

The deletion from `where` in step 2 is not a detail. Without it the map remembers sums of lines that are gone. Our second sample shows what happens then.

#### Hand run from index 0

Let's run the first sample, `a = [50, 20, -20, 30, -80, 40, -15]`. The page is written oldest first, and `pre` starts as `[0]`, with `where = {0: 0}`.

```text
i = 0, v = 50:  p = 0 + 50 = 50, new      kept [50]           pre [0, 50]
i = 1, v = 20:  p = 50 + 20 = 70, new     kept [50, 20]       pre [0, 50, 70]
i = 2, v = -20: p = 70 - 20 = 50, seen at t = 1
                pop 70 (line 20); strike-offs 1               kept [50]          pre [0, 50]
i = 3, v = 30:  p = 50 + 30 = 80, new     kept [50, 30]       pre [0, 50, 80]
i = 4, v = -80: p = 80 - 80 = 0, seen at t = 0
                pop 80 (line 30), pop 50 (line 50); strike-offs 2   kept []    pre [0]
i = 5, v = 40:  p = 0 + 40 = 40, new      kept [40]           pre [0, 40]
i = 6, v = -15: p = 40 - 15 = 25, new     kept [40, -15]      pre [0, 40, 25]
```

The output is `2 2`, then `40 -15`, as expected. Notice step `i = 4`: the match was the sum `0` of the **empty** page. A run that clears the whole page always matches `pre[0] = 0`, which is why the map starts with `{0: 0}`.

#### Hand run on the second sample

`a = [10, -10, 10, -5, -5]`:

```text
v = 10:  p = 10, new                  kept [10]          pre [0, 10]      where {0, 10}
v = -10: p = 0, seen at t = 0; pop 10 and delete it   kept []   pre [0]   where {0}
v = 10:  p = 10, new (10 was deleted) kept [10]          pre [0, 10]      where {0, 10}
v = -5:  p = 5, new                   kept [10, -5]      pre [0, 10, 5]
v = -5:  p = 0, seen at t = 0; pop 5, pop 10          kept []   pre [0]
```

The answer is `2 0`, with no second line. Now imagine we had not deleted `10` from the map after the first strike-off. At the third line, `p = 10` would be "seen" at index 1, but `pre` has only one entry then. Depending on the code, that strikes off nothing and still counts a strike-off, or it reads outside the page. Either way the output is wrong.

#### A run that reaches far back

Take the edge test `1 -2 1 1 -1 2 -2`. It looks like it should cancel in neat pairs, but it does not. Let's trace the running sums:

```text
v = 1:   p = 1, new          kept [1]                pre [0, 1]
v = -2:  p = -1, new         kept [1, -2]            pre [0, 1, -1]
v = 1:   p = 0, seen at t = 0: strike off 1 -2 1     kept []     pre [0]
v = 1:   p = 1, new          kept [1]                pre [0, 1]
v = -1:  p = 0, seen at t = 0: strike off 1 -1       kept []     pre [0]
v = 2:   p = 2, new          kept [2]                pre [0, 2]
v = -2:  p = 0, seen at t = 0: strike off 2 -2       kept []     pre [0]
```

Three strike-offs and an empty page: `3 0`. The first run, `1 -2 1`, has no two touching lines that cancel, so a pairs-only solution keeps all three, and then everything after it goes wrong as well. The running sums saw it at once: the sum came back to 0.

#### Why the brute force strikes the right run

The brute force adds lines from the bottom up and stops at the **first** 0. The first 0 from the bottom is the **shortest** run, which is what the statement asks for. And by Observation 3 it is also the **only** run, so stopping early loses nothing. Both solutions therefore strike off the same lines at every step, which is why we can test the fast one against the slow one on thousands of small random diaries. We did, with amounts from -3 to 3, where strike-offs happen all the time, and they always agreed.

#### Why a map from sum to position, and not a set?

A set of running sums would tell us **that** some run adds up to 0, but not **where** it starts. We need the position `t` to know how many lines to pop. So the map stores, for each running sum on the page, the index of that sum in `pre`.

A counting map, the tool for "how many stretches add up to 0", does not fit either. It counts how often each sum was seen, but here a struck-off sum must be forgotten completely, and it can never be seen twice on the page at the same time. Position, not count, is the useful thing to store.

#### What if an amount could be 0?

The constraints say `a_i ≠ 0`, but it is a good test of understanding to ask what would happen. A line of 0 adds up to 0 all by itself, so by the rule it is struck off at once, alone. Our code does exactly that without any change: `p = pre[top] + 0` equals `pre[top]`, which is in the map at `t = top`, so the `while` loop pops nothing, the new line is not pushed, and one strike-off is counted. The invariant still holds. It is nice when the general rule covers the strange case by itself.

#### Two structures, one page

At every moment, three things must agree: `kept` has `m` amounts, `pre` has `m + 1` running sums, and `where` has exactly those `m + 1` sums, each pointing to its own index. Every operation of the loop keeps this true: a push adds one amount, one sum and one map entry; a pop removes one of each. If you ever write a loop that changes one structure and not the others, stop and check this sentence. Most bugs in problems like this one are a broken version of it.

#### Wrong turns worth seeing

**Wrong turn 1: only pairs.** The lesson's hands-on cancelled touching letter pairs, and it is tempting to reuse it: a new line cancels the line just above it if they add up to 0. That catches `20 -20` but never `50 30 -80`. **Lesson: when a problem looks like one you know, check what is really allowed. Here a run can be any length.**

**Wrong turn 2: stale map entries.** The stack and the map must always describe the same page. Popping from one and not the other breaks that. **Lesson: when two structures describe the same thing, every change goes to both.**

**Wrong turn 3: `int` running sums.** With `42949` credits of `100000` and one of `67296`, the sum is exactly `2^32`. In a 32-bit `int` it wraps to 0, which matches the empty page, and the whole page is struck off although nothing was paid. Our anti tests contain exactly this diary. **Lesson: a wrapped number is not just wrong, it can be equal to a right one, and then a hash map happily reports a match.**

**Wrong turn 4: the backward scan.** Correct and `O(n^2)` when nothing is struck off. **Lesson: when each step repeats the sums of the previous step, keep them.**

#### Why is it `O(n)`?

Each amount is pushed at most once and popped at most once, so all the `while` loops together run at most `n` times: the **cost check** of the revision lesson. Each hash map operation (look up, insert, delete) is `O(1)` on average. So the whole run is `O(n)` expected time.

One strike-off can pop many lines at once, as in `1 2 3 ... 50000` followed by `-1250025000`. (Our amounts are at most `10^5`, so such a payment would be split over many lines, but the idea is the same.) That single step is slow, but it can happen only once for those lines, because popped lines never come back. This is **amortized analysis**: the expensive step is paid for by the cheap pushes before it.

#### Counting the work on the sample

The cost check is easier to believe when you count. In the first sample there are 7 lines. The pushes are 50, 20, 30, 40 and -15: five pushes. The pops are 20 (at `i = 2`), then 30 and 50 (at `i = 4`): three pops. The lines -20 and -80 cause strike-offs and are never pushed at all. So the `while` loop turned 3 times in total, and 3 is less than the 5 pushes, as it must be: you cannot pop more than you pushed. The step at `i = 4` did two pops, the most of any step, but it paid for lines that the cheap steps `i = 0` and `i = 3` had put there.

#### How the tests were built

Random diaries with big amounts almost never contain a run that adds up to 0, so they test only the "nothing happens" path. Our generator therefore has modes that make runs on purpose: **blocks** writes a few random amounts and then their exact negative sum, mixed with noise; **nested** writes credits and pays them back in reverse order, so runs sit inside runs; and small amounts like -3 to 3 give strike-offs almost every line. For the slow scan, `10^5` credits and no payment at all. For the `int` trap, a diary whose running sum is exactly `2^32` after 42950 lines.

#### Hearing the signals

- "After each new line", "the newest lines", "struck off and gone": the most recent items are the ones touched, so a **stack**.
- "A run that adds up to 0": two equal **running sums** (prefix sums).
- "Has this sum appeared before?": a **hash map**.
- "A `while` inside a `for`": the **cost check**. Each line is pushed and popped at most once.

Could a queue work? No: a payment settles the newest credits first, never the oldest ones alone.

> **Note:** C has no hash map in its standard library, so the C reference builds a small one: an array of `4n` cells, a hash of the 64-bit sum, and linear probing. Deleted cells are marked as "gone" rather than emptied, so that a later search still walks past them. In C++ `unordered_map` does this for you, in Java `HashMap<Long, Integer>`, in Python a `dict`, and in JavaScript a `Map`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the map start with `{0: 0}`, the sum of the empty page? Yes.
- Are the running sums 64-bit? Yes.
- On a match at `t`, do we pop until exactly `t` lines are left, deleting each popped sum from the map? Yes.
- Is the new line left out of the page when it causes a strike-off? Yes, it is struck off too.
- Is each strike-off counted once, however many lines it removes? Yes.
- If no line is left, do we print only `r 0`? Yes.

[[code-tabs]]

The Java reference keeps `kept` and `pre` as plain arrays with one size counter, `keptSize`: `kept[0..keptSize)` are the lines and `pre[0..keptSize]` their running sums. One counter for both makes it impossible for them to drift apart.

## Testing / Reflection

Let's watch the code on the first sample. Each line either brings the page sum to a new value, and is written, or brings it back to a value the page had before, and then everything after that point is struck off.

[[visual:udhaar-dry-run]]

### What is the time complexity?

Each line is pushed and popped at most once, and each map operation is `O(1)` on average, so the time complexity is `O(n)` expected. The backward scan is `O(n^2)`.

### What is the space complexity?

`O(n)`: the page, its running sums and the map.

### Interesting observations

- The running sums on the page are **all different** at every moment. That one invariant gives both the uniqueness of the run and the correctness of the map.
- A run that clears the whole page matches the sum of the empty page, `0`. Putting `0` in the map at the start handles it with no special case.
- The answer does not depend on the order in which equal-looking runs are found, because there is never a choice.
- The final page does not depend on how fast Gupta ji works, only on the order of the lines. Two diaries with the same lines in a different order can end very differently: `5 -5 3` leaves `3`, but `5 3 -5` leaves all three lines, because `3 -5` is not 0 and `5 3 -5` is not 0 either.
- Every strike-off removes at least two lines, because no single amount is 0. So the number of strike-offs is at most `n / 2`. There is no simple formula for how many lines are left, though, which is why we simulate the page line by line.
- The same idea, running sums plus a map, counts all zero-sum stretches of a fixed array. Here the array changes as we go, so the stack decides which sums are still alive.

### Common mistakes

- Cancelling only touching pairs.
- Forgetting the empty page's sum `0` in the map.
- Not deleting popped sums from the map.
- Pushing the new line before checking, and then forgetting to pop it on a strike-off.
- `int` running sums.
- Counting a strike-off once per popped line instead of once per stroke.
- Printing an empty second line when the page is empty. (Our checker ignores trailing blank lines, but some judges do not.)

### Edge cases our tests check

One line; a pair that clears the page; runs inside runs; a long run that includes an old line; the same run twice; a sum that disappears in a strike-off and comes back later; a payment before any credit; `10^5` credits with nothing struck off; a diary whose running sum reaches exactly `2^32`; and diaries with tiny amounts, where strike-offs happen all the time.

### Interview follow-ups

- "Also print, for each strike-off, which lines it removed." Keep the original index next to each kept amount; on a strike-off, the popped indices and the new line are the run.
- "Strike off a run when it adds up to a multiple of `m`." Store running sums modulo `m` in the map; the rest is the same.
- "Strike off the longest run instead of the shortest." There is only one run, so nothing changes. It is a good question to see whether someone noticed the invariant.
- "Lines can be erased by hand in the middle of the page." Then the page is no longer a stack. A linked list for the page and a different way to find runs are needed.
- "Two customers share the page, and each line says whose it is." Keep one stack, one `pre` and one map per customer; the lines of one never settle the other's.
- "Count, without striking anything off, how many stretches of the diary add up to 0." Running sums and a map that counts each sum: for each new sum, add the number of times it was seen before.

**Reflection: this problem joined two ideas of the revision. The page behaves like a stack, because only the newest lines are ever struck off, and running sums in a hash map find the run that adds up to 0 in `O(1)`; because each line is pushed and popped at most once, the whole diary is handled in linear time.**
