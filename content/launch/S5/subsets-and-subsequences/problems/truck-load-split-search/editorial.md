## Problem

**Ravi has `n ≤ 36` consignments, worth up to `10^12` paise each. Print the largest total value of a set of them that is at most the insurance cover `W`. Write a recursion `listSums(w, i, end, s, out)` that lists the sums of one half of the items, and a function `bestLoad(w, W)` that joins the two halves with sorting and binary search.**

```text
Input        Output
4 19         19
6 11 8 3
```

`11 + 8 = 19` is exactly the cover. Every other set is either smaller or more than 19.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first thing to do here is to read the limits. `n ≤ 36` is a strange number. It is not small enough for `2^n`, and it is far too small for anything clever with big arrays. Such a limit is a hint, and this editorial is about reading that hint.

Let's break the statement into its **key parts**:

- Each consignment is **taken whole or left**: a subset problem.
- The total must be **at most** `W`. Equal to `W` is allowed.
- We want the **largest** such total. We print only the number, not the set.
- The **empty** set is allowed, so the answer is at least `0`.
- Values go up to `10^12` and totals up to `3.6 · 10^13`: **64-bit** numbers.
- `n` is up to **36**.

Before any logic, let's write the shape of the two functions we will fill in:

```cpp
void listSums(const vector<long long>& w, int i, int end, long long s, vector<long long>& out) {
    // base case: i == end, every item of this half is decided: save s
    // pick w[i], then skip w[i]
}

long long bestLoad(const vector<long long>& w, long long W) {
    // list the sums of the first half and of the second half
    // sort the second list
    // for each x of the first list: the best y of the second list, by binary search
}
```

We don't know every line yet. But we know the plan has two parts: a small **recursion** that we already know from the lesson, and a **search** that joins its results.

### Questions about the input

- How big is `n`? **Up to 36.**
- Can a value be bigger than `W`? **Yes.** Then that consignment can never go.
- Can `W` be bigger than the total of all values? **Yes.** Then everything goes.
- Do the values fit in a 32-bit `int`? **No.** `10^12` is far above `2147483647`.
- Are the values sorted? **No**, and they do not need to be.
- Does the order of the consignments matter? **No.** Only which ones go. So we may split the list wherever we like; the middle is just the cheapest place.

### Questions about the output

- What if nothing fits? **Print 0**: the empty truck.
- Do we print the set? **No**, only the total. Ties do not matter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
w = 6 11 8 3, W = 19   ->  19   (11 + 8)
```

**Why this example?** It is the first sample. Notice that the answer takes one item from the first two (`11`) and one from the last two (`8`). Keep this in mind: an answer can mix both halves of the list.

```text
w = 900000000000 800000000000 700000000000 1000000000000 600000000000, W = 2500000000000
    ->  2500000000000   (900000000000 + 1000000000000 + 600000000000)
```

**Why this example?** The values pass `2^31`, so a 32-bit `int` breaks at once. And the best total is **exactly** `W`, so the search must accept "equal", not only "less".

```text
w = 9 8 7 7 8 9 10, W = 6   ->  0
```

**Why this example?** Every value is bigger than `W`. The only set that fits is the empty one, so the answer is `0`. Our code must handle "nothing fits" without a special case that crashes.

Some observations:

- This is "the best subset sum", the same pick / not-pick tree as the lesson. The tree has `2^n` leaves.
- `2^36 = 68,719,476,736`, about `6.9 · 10^10`. Even at `10^9` simple steps a second, that is more than a minute, and a recursion does more than one step per leaf.
- `2^18 = 262,144`. That is tiny. And `2^36 = 2^18 · 2^18`.
- Any set of all `n` items is a set of the **first half** plus a set of the **second half**, and the two parts do not affect each other.

### Brute force

The most direct idea: run pick / not-pick over all `n` items and keep the best total that fits.

```python
def search(i, s):
    global best
    if i == n:
        if s <= W and s > best:
            best = s
        return
    search(i + 1, s + w[i])
    search(i + 1, s)
```

It is correct, and it is our check for small `n`. But count its calls: `2^(n+1) − 1`.

```text
n = 20   ->  about 2.1 million calls     fine
n = 30   ->  about 2.1 billion calls     too slow
n = 36   ->  about 137 billion calls     hopeless
```

You might think of pruning: stop a branch once `s > W`. That helps when the values are big, but not when they are small. With 36 values of about `10^9` and `W = 10^14`, no branch ever passes `W`, and the tree is visited in full. So pruning does not fix the worst case.

### Optimal

Here is the idea, called **meet in the middle**. Split the items into two halves:

- the **first half**: items `0 … mid − 1`, where `mid = n / 2` (rounded down);
- the **second half**: items `mid … n − 1`.

Each half has at most 18 items, so each has at most `2^18 = 262,144` subsets. We can list all of their sums.

Now any set of all the items is a pair: a set of the first half with sum `x`, and a set of the second half with sum `y`. Its total is `x + y`. So the question becomes:

**Among all pairs, one sum `x` from the first list and one sum `y` from the second, find the largest `x + y` that is at most `W`.**

Trying every pair would be `2^18 · 2^18 = 2^36` again, no better. The trick is to fix `x` and ask: which `y` is best for this `x`? We want `x + y ≤ W`, so `y ≤ W − x`, and we want `y` as large as possible. So the best `y` is **the largest second-half sum that is at most `W − x`**. That is a classic **binary search** question, if the second list is **sorted**.

So the plan is:

1. List all sums of the first half into `first`.
2. List all sums of the second half into `second`.
3. Sort `second`.
4. For each `x` in `first` with `x ≤ W`: find the largest `y` in `second` with `y ≤ W − x`, and keep the best `x + y`.

**The recursion that lists the half sums.** This is plain pick / not-pick, but only over one half, from index `i` to `end − 1`:

- **Promise.** `listSums(w, i, end, s, out)` adds to `out` the sum `s + (sum of the chosen items)` for every choice of the items `w[i..end − 1]`.
- **Base case.** `i == end`: every item of this half is decided. Add `s` to `out`.
- **Pick.** `listSums(w, i + 1, end, s + w[i], out)`.
- **Skip.** `listSums(w, i + 1, end, s, out)`.

```python
def list_sums(w, i, end, s, out):
    if i == end:
        out.append(s)
        return
    list_sums(w, i + 1, end, s + w[i], out)
    list_sums(w, i + 1, end, s, out)
```

The first call for the first half is `list_sums(w, 0, mid, 0, first)`, and for the second half it is `list_sums(w, mid, n, 0, second)`. Each half has at most 18 items, so the recursion is at most 19 frames deep, and it makes `2^(h+1) − 1` calls for a half of `h` items. No `cur` list is needed: the sum `s` is a parameter, and each frame has its own copy, so there is nothing to undo.

**The binary search.** We need "the largest value `≤ t`" in a sorted list, where `t = W − x`. The standard tools give "the first value `> t`":

- C++: `upper_bound(second.begin(), second.end(), t)`;
- Python: `bisect_right(second, t)`.

The element **just before** that position is the largest value `≤ t`. So we take the position and subtract one.

Is there always an element before it? Yes, as long as `t ≥ 0`. The empty choice of the second half has sum `0`, so `second` always contains `0`, and `0 ≤ t`. That is why we skip every `x > W` first: then `t = W − x` is never negative, and the "minus one" never falls off the front of the list.

Let's run it by hand on the first sample, `w = 6 11 8 3`, `W = 19`. Here `n = 4` and `mid = 2`.

The first half is `6 11`. Its pick / not-pick tree, picking first:

```text
listSums(0, s 0)
├── pick 6:  listSums(1, s 6)
│   ├── pick 11: listSums(2, s 17)   save 17
│   └── skip 11: listSums(2, s 6)    save 6
└── skip 6:  listSums(1, s 0)
    ├── pick 11: listSums(2, s 11)   save 11
    └── skip 11: listSums(2, s 0)    save 0
```

Here are its stack frames, step by step:

1. `listSums(0, 0)` picks 6 and calls `listSums(1, 6)`.
2. `listSums(1, 6)` picks 11 and calls `listSums(2, 17)`.
3. `listSums(2, 17)`: `i == end`. Save 17. Return.
4. Back in `listSums(1, 6)`: skip 11, call `listSums(2, 6)`. Save 6. Return. `listSums(1, 6)` is done.
5. Back in `listSums(0, 0)`: skip 6, call `listSums(1, 0)`.
6. `listSums(1, 0)` picks 11: save 11. Then skips 11: save 0. Done.

Seven calls, four saved sums, and never more than 3 frames on the stack at once. The order of `first` follows the tree from left to right: pick before skip. That order does not matter for the answer, because we look at every `x` anyway.

So `first = [17, 6, 11, 0]`. In the same way the second half `8 3` gives `[11, 8, 3, 0]`, and after sorting, `second = [0, 3, 8, 11]`.

Now the search, one `x` at a time, from index 0:

```text
x     W - x   largest y <= W - x   x + y   best
17    2       0                    17      17
6     13      11                   17      17
11    8       8                    19      19
0     19      11                   11      19
```

Look at the row `x = 11`. `upper_bound` of 8 in `[0, 3, 8, 11]` points at 11, the first value bigger than 8. One step back is 8 itself. So `y = 8` and the total is exactly `W`. The answer is 19.

It helps to do one binary search fully by hand, with the loop the Java and C references use. We want the largest value `≤ 8` in `second = [0, 3, 8, 11]`. Keep `lo = 0`, `hi = 3` and `ans = -1`:

```text
lo hi  m  second[m]  <= 8 ?   action
0  3   1  3          yes      ans = 1, lo = 2
2  3   2  8          yes      ans = 2, lo = 3
3  3   3  11         no       hi = 2
stop: lo > hi, ans = 2, so y = second[2] = 8
```

When `second[m] ≤ t`, index `m` is a candidate, and a bigger one may lie to the right, so we save it and move right. When `second[m] > t`, everything from `m` on is too big, so we move left. The loop ends with `ans` at the last index whose value is `≤ t`. This is the same answer as `upper_bound − 1`, written out.

One more small case, with an odd `n`: `w = 4 5 6`, `W = 10`. Now `mid = 1`, so the first half is just `4` and the second half is `5 6`. Then `first = [4, 0]` and `second` sorted is `[0, 5, 6, 11]`. For `x = 4` the room is 6, and the largest `y ≤ 6` is 6: total 10. For `x = 0` the room is 10, and the largest `y ≤ 10` is 6: total 6. The answer is 10, that is `4 + 6`. The halves have different sizes, 1 and 2, and nothing in the method cares.

> **Note:** The answer uses `11` from the first half and `8` from the second. Neither half alone can see it: the first half's best is 17 and the second half's best is 11. The answer only appears when the two halves **meet**.

**Why is it correct?** Take the best set `S` of the whole problem. Its first-half part has some sum `x*`, and its second-half part has some sum `y*`, with `x* + y* ≤ W`. The value `x*` is in `first`, because `first` holds the sum of **every** choice of the first half. When the loop reaches `x*`, the binary search finds the largest `y ≤ W − x*`. Since `y*` is one of the candidates, the `y` found is at least `y*`, so the loop sees a total at least `x* + y*`. And every total the loop ever sees is a real set that fits. So the best total it sees is exactly the answer.

**How much work is it?** For `n = 36`:

```text
list both halves    2 · (2^19 - 1)  ≈ 1.0 million calls
sort second         2^18 · 18       ≈ 4.7 million comparisons
binary searches     2^18 · 18       ≈ 4.7 million steps
total                               ≈ 10 million steps
```

Compare about `10^7` with about `1.4 · 10^11` for the plain search: more than ten thousand times less. We paid with memory: two lists of `2^18` numbers, about 2 MB each with 8-byte numbers. That is the trade of meet in the middle: **time for memory**.

**Why split exactly in the middle?** Suppose the first part has `a` items and the second has `n − a`. We list `2^a` sums on one side and `2^(n − a)` on the other, sort one of them and search it once per sum of the other side. The work grows like the bigger of the two, `2^max(a, n − a)`. For `n = 36`:

```text
split     sums on the two sides       about
18 / 18   262144 + 262144             0.5 million
12 / 24   4096 + 16777216             16.8 million
6 / 30    64 + 1073741824             1.07 billion
```

The cost is smallest when the two sides are equal. With an odd `n`, one half has one item more; that only doubles one list, which is still small.

Now some wrong turns worth seeing.

**Wrong turn 1: the plain search "with a fast language".** It is tempting to think C++ can do it. It cannot: `1.4 · 10^11` calls take minutes in any language. **Lesson: read `n` and compute `2^n` before you write a single line.**

**Wrong turn 2: pair every `x` with every `y`.** Two nested loops over `first` and `second` look natural after listing the halves. But that is `2^18 · 2^18 = 2^36` pairs, the same as the brute force. **Lesson: the halves only help if you join them faster than all pairs. Sorting one side and searching it is what makes the join fast.**

**Wrong turn 3: `int` for the sums.**

```java
static void listSums(int[] w, int i, int end, int s, int[] out)
```

With values near `10^9`, a sum of three of them passes `2147483647` and wraps around to a negative number. A negative "sum" looks like a load that fits easily, and the answer comes out wrong. With values up to `10^12`, the numbers do not even fit when you read them. **Lesson: ask how big the largest sum can be, `36 · 10^12` here, not only how big one input is.**

**Wrong turn 4: the wrong edge of the binary search.** `lower_bound` (Python `bisect_left`) gives the first value **`≥ t`**. One step back from it is the largest value **strictly less** than `t`. On the first sample, for `x = 11` it finds `y = 3` instead of `8`, and the program prints 17 instead of 19. It loses every load of exactly `W`. The opposite slip, `upper_bound` without the "minus one", takes the first value **bigger** than `t`, so the total passes `W` (and at the end of the list it reads past the last element). **Lesson: say the question in words, "the largest `y` with `y ≤ t`", and check the equal case on a tiny list by hand.**

**Wrong turn 5: losing the empty choice.** Some learners write the half recursion so that it saves a sum only after picking something, or they start the lists without the empty set "because an empty truck is not a load". Then `0` is missing from `second`, and for an `x` close to `W` no `y` fits at all. In C++ the "minus one" then steps before the first element, which is undefined behaviour. In Python it is worse, because it is silent: `second[-1]` is the **last** element, the biggest sum, and the total jumps above `W`. **Lesson: the empty choice is a real choice. The pick / not-pick tree always has the all-skip leaf, and it is what keeps the search safe.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the values, `W`, the sums and the answer all **64-bit**? Yes.
- Does `listSums` save `s` only at `i == end`, and make both calls otherwise? Yes.
- Does the second half start at `mid` and end at `n`? Yes; for odd `n` the second half is one item longer, which is fine.
- Is `second` **sorted** before the searches? Yes. (`first` does not need to be sorted.)
- Do we skip `x > W`? Yes, so `W − x ≥ 0` and the "minus one" is safe.
- Is the search "largest `≤ W − x`", that is `upper_bound − 1`? Yes.
- Does `best` start at `0`, the empty truck? Yes.

A few language notes. In C++, `upper_bound` returns an iterator; step back with `- 1` and read it with `*`. In Python, `bisect_right(second, W - x) - 1` is the index. In Java we write the binary search ourselves (`lastAtMost`), because `Arrays.binarySearch` returns any one match among equal values, or a negative code when the value is missing, and both are easy to misuse. In C, the `qsort` comparator must not `return p - q` for `long long` values: the difference does not fit in an `int`, the sign can flip, and the array is sorted wrong. Compare with `(p > q) - (p < q)` instead. In JavaScript, every sum is below `2^53`, so a plain `Number` is exact, and a `Float64Array` sorts numbers as numbers. (A plain array's `sort()` would sort them as text.)

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the leaves of each half save their sums, and then each first-half sum meets its best partner from the sorted second half.

[[visual:truck-load-dry-run]]

### What is the time complexity?

Let `h = n / 2`, at most 18. Listing a half makes `2^(h+1) − 1` calls. Sorting `second` is `O(2^h · h)`. Each of the `2^h` binary searches is `O(h)`. So the time complexity is `O(2^(n/2) · n)`, about `10^7` steps for `n = 36`. The plain search is `O(2^n)`, about `10^11`. In practice the Python reference finishes a test with `n = 36` in about a quarter of a second, and the C++ one in a few hundredths of a second, while the plain search in C++ does not finish within a minute.

### What is the space complexity?

Two lists of at most `2^18 = 262,144` sums each: `O(2^(n/2))`, about 4 MB with 64-bit numbers. The recursion stack is at most 19 frames deep.

### Interesting observations

- Meet in the middle turns `2^n` into about `2^(n/2)`. That square root is the whole gain. It works because the two halves are **independent**: any first-half choice can go with any second-half choice.
- Only **one** list needs to be sorted. The other is just walked through.
- If you sort **both** lists, you can replace the binary searches with **two pointers**: walk `x` up the first list and `y` down the second list. That is `O(2^(n/2))` after sorting.
- Here is the two-pointer join on the first sample. Sort both lists: `first = [0, 6, 11, 17]`, `second = [0, 3, 8, 11]`. Start with `x` at the smallest first sum and `y` at the biggest second sum. If `x + y > W`, move `y` down, because a bigger `x` would not help it. Otherwise the pair fits: record it and move `x` up. The pairs seen are `0 + 11`, `6 + 11`, then `11 + 11` (too much, so `y` moves to 8), `11 + 8 = 19`, then `17 + 8` and `17 + 3` (too much), and `17 + 0 = 17`. The best is 19, the same answer, with no binary search.
- The half sums could also be listed with a bitmask loop over `2^h` masks, as in the lesson. The recursion is a little faster here, because each call adds one value to `s` instead of looping over all `h` bits of a mask, and it is the same pick / not-pick tree you already trust.
- Many half sums can be equal, for example with equal values. That is fine: equal values in `second` do not confuse "the largest `y ≤ t`", and we never need to remove them.
- The recursion here needs no undo, because it carries only a number `s`, not a list.
- The same idea answers other questions: count the sets with total exactly `W` (count equal partners instead of the largest), or find the total closest to `W` from either side (look at the neighbour above too).

### Common mistakes

- Running plain pick / not-pick for `n = 36`.
- Joining the halves with two nested loops.
- Using `int` anywhere on the path of a sum, or reading values with `nextInt()`.
- `lower_bound − 1` (misses totals of exactly `W`) or `upper_bound` without `− 1` (totals above `W`).
- Forgetting to skip `x > W`, so `W − x` is negative and the search index becomes `−1`.
- Searching an unsorted list.
- In C, a comparator that returns `p - q` for 64-bit values.
- Splitting into halves of very different sizes, such as 30 and 6: then one list has `2^30` sums and the gain is gone.

### Edge cases our tests check

One consignment that is exactly `W`, or worth more than `W`; two that are too much together; odd `n` (halves of different sizes); an answer that needs one item from each half, and one that lies inside one half; 36 values of `10^12` that all fit (`3.6 · 10^13`, the largest answer) or none of which fits; `W = 1` with 36 values of 1; `W` far above the total; equal values; powers of two; loads of exactly `W` with `n = 36` (aimed at the strict search); values near `10^9` with `W` below `2^31` (aimed at `int` sums); and many tests with `n = 36`, which the plain search cannot finish.

### Interview follow-ups

- "Count the sets whose total is **exactly** `W`." For each `x`, count how many `y` equal `W − x`: `upper_bound − lower_bound` on the sorted list.
- "Find the total **closest** to `W`, above or below." Check both neighbours of `W − x` in the sorted list.
- "What if `n = 60`?" `2^30` sums per half is about a billion numbers: too much memory. Meet in the middle has its limits too.
- "What if the values are small, like at most 1000?" Then a different method, counting reachable totals in a table (dynamic programming), works for large `n`. You will learn it later.
- "Also print **which** consignments go." Store each half sum together with the mask of its items, `(sum, mask)`, sort the second list by sum, and remember the pair of masks that gave the best total. The two masks together name the set.
- "Can you do it without the binary search?" Yes: sort both lists and use two pointers.

**Reflection links a new idea to an old one: binary search answers "the largest value at most `t`" in a sorted list; meet in the middle uses recursion to build two small sorted lists, so that this one old question, asked `2^18` times, replaces `2^36` leaves.**
