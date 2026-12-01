## Problem

**Given `n ≤ 24` weights and an amount `x` of dal on the left pan, count the ways to put every weight on the right pan, on the left pan next to the dal, or in the box, so that the tarazu balances.**

```text
Input        Output
2 100        2
100 200
```

The 100 g weight alone on the right pan balances 100 g of dal. So does the 200 g weight on the right pan with the 100 g weight next to the dal. No other placing works, so the answer is 2.

## Understand The Problem

Let's not jump to code. This is a revision problem: two ideas from the module are hiding inside it, and the statement does not name either of them. Our first job is to see them.

> **Note:** In a timed round, the limits are your best clue. Here `n ≤ 24` and every weight has **three** choices. Before you write anything, compute `3^24`. That one number decides the whole plan.

Let's break the statement into its **key parts**:

- We get `n` **weights**. Weight `i` has `w_i` grams. Equal grams can repeat, but each weight is a **separate object**.
- The dal, `x` grams, always sits on the **left pan**.
- Each weight goes to exactly one of **three places**: the right pan, the left pan (with the dal), or the box.
- The tarazu **balances** when `x + (weights on the left pan) = (weights on the right pan)`.
- We **count** the placings that balance. We do not print them.
- Two placings are different if **some weight** is in a different place.

A small trick turns the balance rule into something simpler. Give each weight a **sign**: `+1` if it is on the right pan, `-1` if it is on the left pan, `0` if it is in the box. Move the left-pan weights to the other side of the rule:

```text
x + (left-pan weights) = (right-pan weights)
x = (right-pan weights) - (left-pan weights)
x = sum of sign[i] * w[i]
```

So a placing balances exactly when its **signed total** is `x`. From now on we only talk about signed totals: right pan counts plus, dal pan counts minus, box counts nothing.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countWays(const vector<long long>& w, long long x) {
    // return how many sign choices (+1, -1, 0 for each weight) give a signed total of x
}
```

We don't know the body yet. But we know the input (the weights and `x`), the output (one count) and its type.

### Questions about the input

- Can `n` be 1? **Yes.** Then there are 3 placings, and at most one of them can balance (the weight on the right pan, when `w_1 = x`).
- Can two weights be equal? **Yes.** They are still two weights, and swapping them gives a different placing.
- Can `x` be bigger than all the weights together? **Yes.** Then nothing balances and the answer is 0.
- Can `x` be 0? **No.** `x ≥ 1`: a customer always wants some dal. This saves us from the question "does the empty pan count?".
- Can a weight be 0 grams? **No.** Every `w_i ≥ 1`.

### Questions about the numbers

- How big can a signed total get? **`24 · 10^9 = 2.4 · 10^10`** in either direction. That passes `2^31 - 1 = 2147483647`, so totals need 64 bits.
- How big can the answer get? Less than `3^24 = 282429536481`, the number of all placings. With 24 weights of 1 g and `x = 1`, it is `27114249960`. That passes `2^31` too.
- Is the answer ever 0? **Yes.** For example when all weights are even and `x` is odd: every signed total is even.

### Questions about the output

- One number? **Yes**, the count.
- Any modulo? **No.** The exact count fits in 64 bits.

> **Note:** Two different values need 64 bits here: the **signed totals** (up to `2.4 · 10^10`) and the **count** (up to about `2.8 · 10^11`). A learner who fixes the first and forgets the second passes every small test and fails the big ones.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

The first idea from the module is the **pick or skip** recursion. Here it has a small change: every weight has three branches instead of two. Stand at weight `i` and try all three places. When every weight has a place, we hold one full placing, a **leaf** of the tree. Here is the tree for the first sample, weights `[100, 200]`, with the signed total in each box. The three branches are, from left to right, right pan (`+`), dal pan (`-`) and box (`0`).

```text
                           (i=0, s=0)
              +100 /          | -100          \ box
          (1, 100)         (1, -100)           (1, 0)
         /   |    \        /   |    \         /   |   \
     (2,300)(2,-100)(2,100) (2,100)(2,-300)(2,-100) (2,200)(2,-200)(2,0)
```

The bottom row has `3^2 = 9` leaves with totals 300, -100, 100, 100, -300, -100, 200, -200 and 0. Two leaves show 100, so the answer is 2. The first is "+100, box": the 100 g weight on the right pan. The second is "-100, +200": the 100 g weight with the dal and the 200 g weight on the right pan.

Let's look at three examples before we look for speed.

```text
n = 1, x = 3, w = [5]   ->  0
```

**Why this example?** It is the smallest input with the answer 0. The weight is too heavy alone, and with only one weight there is nothing to put next to the dal. A solution that prints 1 for "some placing exists" is wrong at once.

```text
n = 3, x = 1000, w = [500, 500, 1000]   ->  4
```

**Why this example?** It has two equal weights. The placing "1000 and the first 500 on the right, the second 500 with the dal" and the placing "1000 and the second 500 on the right, the first 500 with the dal" are **different**, because a different weight sits in each place. Any idea that removes duplicates, or counts each total only once, prints 3 here.

```text
n = 4, x = 25, w = [1, 3, 9, 27]   ->  1
```

**Why this example?** Powers of 3 are special: every amount from 1 to 40 can be weighed in **exactly one** way, here `25 = 27 - 3 + 1`, which means 27 on the right pan and 3 next to the dal (and 1 on the right pan, 9 in the box). It shows that the dal pan is not a decoration: without it, 25 cannot be made at all.

Some observations:

- **Observation 1:** the answer depends only on the **signed total** of a placing, and a total is a plain sum. Sums do not care about order, so we may cut the list of weights anywhere and add the two parts.
- **Observation 2:** equal weights make **many placings share one total**. A correct count must count every one of them.
- **Observation 3:** the tree has `3^n` leaves. For `n = 12` that is `531441`, fast. For `n = 24` it is about `2.8 · 10^11`, hopeless.
- **Observation 4:** `3^24 = 3^12 · 3^12`. The work we cannot afford is the **product** of two amounts we can afford. That is the signal for the second idea of this problem: two small searches and a match between them.

### Brute force

Let's start from index 0 and try every placing. The recursion carries `i`, the next weight to place, and `s`, the signed total so far:

```python
def count_from(i, s):
    if i == n:
        return 1 if s == x else 0
    return count_from(i + 1, s + w[i]) + count_from(i + 1, s - w[i]) + count_from(i + 1, s)
```

Use the leap of faith to trust it. **Promise:** `count_from(i, s)` returns how many ways to place the weights `i..n-1` make the full total equal to `x`, when the weights before `i` already add up to `s`. At `i == n` nothing is left to place, so there is one way (place nothing) and it works only if `s == x`. For `i < n`, weight `i` goes to exactly one of the three places, and each call counts the ways for one place. The three groups do not overlap and together cover every placing, so their sum is the answer.

On the first sample, `count_from(0, 0)` makes 13 calls and finds the two leaves with total 100. It is correct. But it visits all `3^n` leaves. For `n = 24` that is `2.8 · 10^11`; even at `10^9` calls a second it would run for almost five minutes. **Lesson: three choices per item grow much faster than two. With `n = 24` and three choices, one tree is out of the question.**

Can pruning save us, the way it did in the backtracking chapter? Not really. A rule like "stop when the total passes `x`" is not safe, because a later weight can go on the dal pan and bring the total back down. Every branch can still reach `x` until the very end.

### Optimal

Cut the weights into a **left half** `w[0..mid-1]` and a **right half** `w[mid..n-1]`, with `mid = n / 2`. Every placing of all the weights is one placing of the left half together with one placing of the right half. Its signed total is the left part's total plus the right part's total. If the left part's total is `s`, the whole placing balances exactly when the right part's total is `x - s`.

```text
whole placing  =  left half part  +  right half part
      x        =        s         +      x - s
```

So the plan is:

1. List the signed totals of **all** `3^mid` placings of the left half.
2. List the signed totals of **all** `3^(n - mid)` placings of the right half.
3. For each left total `s`, **count** how many right totals equal `need = x - s`, and add that count.

This is **meet in the middle**: two searches, one from each end, meet at the cut.

Steps 1 and 2 are the three-branch recursion, run on one half at a time. It gets the range `[i, end)` and the total so far, and stores the total at each leaf:

```python
def collect_sums(w, i, end, s, out):
    if i == end:
        out.append(s)
        return
    collect_sums(w, i + 1, end, s + w[i], out)  # right pan
    collect_sums(w, i + 1, end, s - w[i], out)  # dal pan
    collect_sums(w, i + 1, end, s, out)         # box
```

**Promise:** `collect_sums(w, i, end, s, out)` appends `s + t` for the total `t` of every placing of `w[i..end-1]`, once per placing. At `i == end` the only placing of nothing has total 0, so it appends `s`. For `i < end`, weight `i` is in exactly one of three places, and each call covers the placings with weight `i` in one place. Every placing is stored exactly once.

The leaf where every weight of a half stays in the box has total 0. It must stay in the list: it stands for "this half puts nothing on either pan", and many good placings do exactly that.

Step 3 needs a fast answer to "how many right totals equal `need`?". Two tools from earlier stages work:

- **Sort and two binary searches.** Sort the right totals. All copies of `need` now sit together in one block. Lower bound gives the first position with a value `≥ need`, upper bound the first with a value `> need`. The block size is their difference. In C++, `equal_range` gives both.
- **A hash map** from each right total to how many times it appears. In Python, `Counter(right)` builds it in one line.

The C++, Java, C and JavaScript references sort; the Python reference uses `Counter`, because half a million binary searches written in Python are slow. Both give the same counts.

```cpp
sort(right.begin(), right.end());
long long total = 0;
for (long long s : left) {
    long long need = x - s;
    auto range = equal_range(right.begin(), right.end(), need);
    total += range.second - range.first;
}
```

#### Hand run from index 0

Let's run the first sample: `w = [100, 200]`, `x = 100`. Here `n = 2`, so `mid = 1`: the left half is `[100]` and the right half is `[200]`.

The frames of `collect_sums(w, 0, 1, 0, left)`:

```text
collect_sums(i=0, s=0)        place w[0] = 100
  collect_sums(i=1, s=100)    i == end: store 100      left = [100]
  collect_sums(i=1, s=-100)   i == end: store -100     left = [100, -100]
  collect_sums(i=1, s=0)      i == end: store 0        left = [100, -100, 0]
```

The frames of `collect_sums(w, 1, 2, 0, right)`:

```text
collect_sums(i=1, s=0)        place w[1] = 200
  collect_sums(i=2, s=200)    store 200                right = [200]
  collect_sums(i=2, s=-200)   store -200               right = [200, -200]
  collect_sums(i=2, s=0)      store 0                  right = [200, -200, 0]
```

Now the matching, in the order the left totals were stored:

```text
left total 100:   need = 100 - 100 = 0     found 1   total = 1
left total -100:  need = 100 + 100 = 200   found 1   total = 2
left total 0:     need = 100 - 0 = 100     found 0   total = 2
```

The answer is 2. The first match is "100 g on the right pan, 200 g in the box". The second is "100 g with the dal, 200 g on the right pan". The third left total, 0, needs a right part of 100, and the right half cannot make 100: it can only make 200, -200 or 0.

#### Hand run on the second sample

`w = [500, 500, 1000]`, `x = 1000`, `mid = 1`. The left half `[500]` stores `500, -500, 0`. The right half `[500, 1000]` has 9 placings. Their totals, in the order the recursion stores them:

```text
1500, -500, 500, 500, -1500, -500, 1000, -1000, 0
```

Sorted: `[-1500, -1000, -500, -500, 0, 500, 500, 1000, 1500]`.

```text
left total 500:   need 500    block of 500 has size 2    total = 2
left total -500:  need 1500   block of 1500 has size 1   total = 3
left total 0:     need 1000   block of 1000 has size 1   total = 4
```

The answer is 4. Look at the first line: the right half makes 500 in **two** ways, "500 on the right, 1000 in the box" and "500 with the dal, 1000 on the right". Each of them, joined with "the first 500 on the right pan", is a different full placing. A search that only asks "is 500 there?" adds 1 and ends with 3.

#### Wrong turns worth seeing

**Wrong turn 1: only two places.** Many learners read "weights" and think of the usual subset problem: each weight is used or not. That forgets the dal pan. On the first sample it finds only "100 on the right" and prints 1. On `[1, 3, 9, 27]` with `x = 25` it prints 0. **Lesson: count the choices per item from the statement, not from memory. Here it is three.**

**Wrong turn 2: a yes/no search.** Writing `if need in set(right): total += 1` feels natural, and it passes every test where all right totals are different. The second sample already breaks it. **Lesson: when you count matches between two lists, add the size of the block of equal values, not 1.**

**Wrong turn 3: an `int` count.** The signed totals were made 64-bit because the statement warned about them. The count looks small on the samples, so it stays `int`. With 24 weights of 1 g and `x = 1`, the true count is `27114249960`, and an `int` wraps it to a wrong number. **Lesson: check the biggest answer, not only the biggest input value.**

**Wrong turn 4: the full tree.** The plain three-branch recursion over all 24 weights is correct and very short. It is also `2.8 · 10^11` leaves. **Lesson: when one tree is too big, ask whether it is the product of two trees that are small.**

#### Why it is correct: a short proof

Let `L` be the list of left totals and `R` the list of right totals, both with repeats. Map each full placing `P` to the pair (`P` on the left half, `P` on the right half). This is a one-to-one match between full placings and pairs (one left placing, one right placing): every full placing gives one pair, and every pair joins back into exactly one full placing. The total of `P` is the sum of the two parts' totals. So the number of balancing placings is the number of pairs `(a, b)` with `total(a) + total(b) = x`. For a fixed left placing `a` with total `s`, the good `b` are exactly the right placings with total `x - s`, and their number is the size of the block of `x - s` in `R`. Adding this over every `a`, that is over every entry of `L`, gives the answer. The recursion lists every placing of a half exactly once, as the promise showed, so nothing is counted twice and nothing is missed.

#### How deep, how fast, how much memory?

The recursion goes one level per weight of a half, so it is at most `12 + 1 = 13` frames deep. A half with `h` weights makes `(3^(h+1) - 1) / 2` calls: `797161` calls for `h = 12`.

Each half has `3^12 = 531441` totals. Sorting one list costs about `531441 · 20 ≈ 10^7` steps, and the matching does two binary searches of about 20 steps for each left total, another `2 · 10^7` steps. That is far below a second in C++ and Java. The Python reference with `Counter` runs in well under a second too.

The memory is the two lists: about `10^6` numbers of 8 bytes, around 8 MB.

> **Note:** The C++, Java, C and JavaScript references sort the **left** totals as well. Correctness does not need it, but then `need = x - s` falls steadily, so the binary searches walk through the right list in order and the memory they read is already in the cache. Same plan, faster run.

#### Why the middle, and what about odd n?

Any cut is correct; the proof never used where the cut is. The cut only changes the cost. With `h` weights on the left, the work is about `3^h + 3^(n - h)`. For `n = 24`:

```text
h = 6:   3^6  + 3^18  =  about 3.9 · 10^8
h = 10:  3^10 + 3^14  =  about 4.8 · 10^6
h = 12:  3^12 + 3^12  =  about 1.1 · 10^6
```

The bigger half decides the cost, so the best cut makes the halves equal. For odd `n`, say `n = 23`, the halves have 11 and 12 weights. Our code uses `mid = n / 2`, so the right half gets the extra weight. When `n = 1`, the left half is empty: its only placing is "nothing", total 0, and the right half does all the work. That case is in our tests.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `collect_sums` have **three** calls, with `+w[i]`, `-w[i]` and no change? Yes.
- Does it store a total **only** at the leaf `i == end`, so each placing is stored once? Yes.
- Is the "all in the box" placing of each half stored? Yes: it is the path that always takes the third branch.
- Are the right totals **sorted** (or counted in a map) before the matching? Yes.
- Do we add the **block size**, not 1? Yes.
- Are the totals, `need` and the count 64-bit? Yes.
- For `n = 1`, `collect_sums(w, 0, 0, 0, left)` stores just 0. Does the count still come out right? Yes.

The Python, C++ and Java references keep `need`, `found` and `total` in named variables, so the dry run can show each match. Java collects the totals into a `long[]` of size `3^h` instead of a list, to avoid boxing half a million numbers. The C reference does the same with `malloc`.

[[code-tabs]]

Notice how short this part is. The real work was in the thinking: the sign trick and the cut.

## Testing / Reflection

Let's watch the code on the first sample. First the leaves of the left half store 100, -100 and 0, then the leaves of the right half store 200, -200 and 0. Then each left total looks for its partner on the right.

[[visual:tarazu-dry-run]]

### What is the time complexity?

A half with `h` weights makes `O(3^h)` calls. Sorting its totals costs `O(3^h · h)`, and the matching costs `O(3^h · h)` with binary search or `O(3^h)` on average with a hash map. With `h ≈ n / 2`, the time complexity is `O(3^(n/2) · n)`: about `10^7` steps for `n = 24`, against `2.8 · 10^11` leaves for the full tree.

### What is the space complexity?

The two lists hold `3^mid + 3^(n - mid)` totals: `O(3^(n/2))`, about `10^6` numbers for `n = 24`. The recursion uses at most 13 frames, `O(n)`.

### Interesting observations

- The sign trick (`+1`, `-1`, `0`) turned a balance with two pans into a single sum. Many "two sides" puzzles become easy once you move everything to one side of the equation.
- Meet in the middle does not care how many branches each item has. With two branches it cuts `2^40` into `2^20 + 2^20`; here it cuts `3^24` into `3^12 + 3^12`. The square root of the work is what matters.
- The recursion is the pick or skip recursion with one more branch. A good recursive function takes its range `[i, end)` as arguments, so it can run on each half without change.
- Powers of 3 give exactly one way for each amount up to half their sum. That is the balanced ternary system, and it is why old shops kept weights of 1, 3, 9 and 27.
- No pruning by "the total passed `x`" is safe, because a weight on the dal pan can bring the total back.

### Common mistakes

- Two branches instead of three (forgetting the dal pan, or forgetting the box).
- A yes/no search (`set`, `binary_search`) that adds 1 instead of the block size.
- An `int` count: it can reach about `2.7 · 10^10`.
- `int` totals in C++ or Java: 12 weights of `10^9` already pass `2^31`.
- Forgetting to sort the right totals before the binary searches.
- Running the full `3^n` tree for `n = 24`.

### Edge cases our tests check

`n = 1` (an empty left half), a weight that cannot help (answer 0), all weights even with `x` odd, powers of 3 (exactly one way), equal weights with huge counts (24 weights of 1 g, the answer `27114249960`), 24 weights of `10^9` (sums far past `2^31`), `x` equal to the sum of all weights (only "everything on the right pan"), `x` bigger than every total (answer 0), odd `n`, and values from only three numbers, which make big blocks of equal totals.

### Interview follow-ups

- "Print one balancing placing, not the count." Store, next to each total, how the half was placed (a base-3 code). When a left total finds a partner, join the two codes.
- "What if each weight may also be used at most on one pan, but the dal can go on either pan?" Then `x` and `-x` both work. Count the placings with total `x` and with total `-x` and add them.
- "Find the amount closest to `x` that can be weighed." For each left total, binary search the sorted right totals around `x - s` and keep the best difference.
- "What if all weights are small, say at most 100 grams?" Then the totals lie between `-2400` and `2400`, and a table of counts by total, filled weight by weight, works in `O(n · 4801)`. You will meet that idea in the dynamic programming stage.
- "Can the half lists be built already sorted?" Yes: with one more weight, the new list is the merge of three shifted copies of the old sorted list (`+w`, `-w`, `0`). Then no sort is needed and the matching can use two pointers.

**Reflection: this problem joined two tools from the module. The three-branch recursion lists every placing of a few weights, and meet in the middle cuts one tree of `3^24` leaves into two trees of `3^12`, matched by counting equal totals in a sorted list.**
