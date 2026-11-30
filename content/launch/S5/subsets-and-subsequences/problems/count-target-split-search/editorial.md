## Problem

**Given `n ≤ 40` numbers (positive, negative or zero) and a target `k`, count the subsets whose sum is exactly `k`. The empty subset has sum 0 and counts when `k = 0`.**

```text
Input        Output
3 2          2
2 -1 3
```

The 8 subsets of `[2, -1, 3]` have sums 0, 2, -1, 3, 1, 5, 2 and 4. Two of them, `{2}` and `{-1, 3}`, add up to 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most important question is "how big is `n`?" The answer 40 is the whole story of this problem: it is too big for one search, and small enough for two.

Let's break the statement into its **key parts**:

- We get a list of `n` **entries**. Each can be **positive, negative or zero**.
- A **group** is a **subset**: for each entry we decide "in" or "out". Order does not matter.
- Two groups are different when they choose **different positions**, even if the numbers are equal. With entries `[1, 1]`, the groups "first 1" and "second 1" are two different groups.
- We **count** the groups with sum exactly `k`. We do not print them.
- The **empty** group is a group. Its sum is 0. So when `k = 0`, it is always counted.
- `n` is at most **40**, so there are up to `2^40` groups.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long countTarget(const vector<long long>& a, long long k) {
    // return how many subsets of a have sum k
}
```

We don't know the body yet. But we know the input (the entries and `k`), the output (one count) and its type: a count of subsets can be as big as `2^40`, so it is a 64-bit number.

### Questions about the input

- Can `n` be 1? **Yes.** Then there are 2 subsets: the empty one and the entry alone.
- Can an entry be negative? **Yes**, down to `-10^9`.
- Can an entry be 0? **Yes.** A zero doubles the count: every group can take it or leave it without changing its sum.
- Can entries repeat? **Yes.** Equal entries at different places are still different choices.
- Can `k` be negative or 0? **Yes**, from `-4 · 10^10` to `4 · 10^10`.

### Questions about the numbers

- How big can a sum get? **`40 · 10^9 = 4 · 10^10`.** That is past `2^31 - 1 = 2147483647`, so sums need 64 bits.
- How big can the answer get? **`2^40 = 1099511627776`**, when every entry is 0 and `k = 0`. That also needs 64 bits.
- Is the answer ever 0? **Yes**, for example when every entry is even and `k` is odd.

### Questions about the output

- One number? **Yes**, the count.
- Does the order of the groups matter? **No.** We only count them.
- Any modulo? **No.** The exact count fits in 64 bits.

> **Note:** Always check the biggest value before you pick a type. The two big values here are different: a **sum** can reach `4 · 10^10`, and the **count** can reach `2^40`. Both pass `2^31`, so both are `long long` in C++ and `long` in Java.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

The lesson of this chapter gives us a tool at once: the **pick/not-pick** recursion. Stand at entry `i` and decide: pick it or skip it. When every entry is decided, we hold one subset. Here is the tree for the first sample, `[2, -1, 3]`, with the running sum in each box. Left branches pick, right branches skip.

```text
                         (i=0, sum=0)
                  pick 2 /          \ skip 2
            (i=1, sum=2)             (i=1, sum=0)
        pick -1 /     \ skip      pick -1 /    \ skip
     (2, 1)           (2, 2)       (2, -1)      (2, 0)
     /    \           /    \       /    \       /    \
  (3,4)  (3,1)     (3,5)  (3,2)  (3,2) (3,-1) (3,3)  (3,0)
```

The bottom row holds the 8 leaves: the sums 4, 1, 5, 2, 2, -1, 3, 0. Two leaves show 2, so the answer is 2. The tree has `2^n` leaves, one per subset.

Let's look at three examples before we look for speed.

```text
n = 1, k = 0, a = [5]   ->  1
```

**Why this example?** It is the smallest input, and its only answer is the **empty** subset. A solution that forgets the empty subset prints 0 here. It reminds us that "no entries" is a real choice.

```text
n = 2, k = 1, a = [1, 1]   ->  2
```

**Why this example?** The two groups `{first 1}` and `{second 1}` have the same numbers but are different groups. Any idea that removes duplicates, or counts each **sum** only once, breaks here.

```text
n = 6, k = 0, a = [1000000000, -1000000000, 0, 7, -7, 0]   ->  16
```

**Why this example?** It mixes everything: huge values, negatives, two zeros and `k = 0`. A sum-0 group takes both or neither of the two huge values (2 ways), both or neither of 7 and -7 (2 ways), and any of the zeros (4 ways): `2 · 2 · 4 = 16`. The empty group is one of the 16.

Some observations:

- **Observation 1:** the answer depends only on which entries we choose, not on their order. So we may cut the list wherever we like.
- **Observation 2:** zeros and equal values make **many subsets share one sum**. A correct count must count every one of them.
- **Observation 3:** the tree has `2^n` leaves. For `n = 20` that is about `10^6`, fast. For `n = 40` it is about `1.1 · 10^12`, hopeless.
- **Observation 4:** `2^40 = 2^20 · 2^20`. The work we cannot afford is the **product** of two numbers we can afford. That is a strong hint that we should do two small searches and combine them, instead of one big one.

### Brute force

Let's start from index 0 and simply try every subset. The simplest way is a bitmask: bit `i` of `mask` says whether entry `i` is in the group.

```python
count = 0
for mask in range(1 << n):
    s = 0
    for i in range(n):
        if mask >> i & 1:
            s += a[i]
    if s == k:
        count += 1
```

On the first sample, `mask = 0` is the empty group with sum 0; `mask = 1` is `{2}` with sum 2, a hit; `mask = 6` is `{-1, 3}` with sum 2, another hit. The other 5 masks miss. So the count is 2.

The pick/not-pick recursion from the lesson does the same work as a tree:

```python
def count_from(i, s):
    if i == n:
        return 1 if s == k else 0
    return count_from(i + 1, s + a[i]) + count_from(i + 1, s)
```

Both are correct. Both look at all `2^n` subsets. For `n = 40` that is `1.1 · 10^12` leaves; even at `10^9` calls per second, the recursion would run for more than half an hour. **Lesson: when `n` is around 40, a full subset search is too slow, but a search over half of the items is fast.**

A quick check of the complexity boxes helps here. `O(2^n)` is what we have. `O(n log n)` or `O(n)` would need some structure we do not have: the values are arbitrary, so no greedy rule and no sorting trick decides which subsets hit `k`. The next box between `2^40` and `n log n` is `2^(n/2)`, about `10^6`, and that is exactly what Observation 4 points at.

### Optimal

Cut the list into a **left half** `a[0..mid-1]` and a **right half** `a[mid..n-1]`, with `mid = n / 2`. Every subset of the whole list is made of exactly one subset of the left half and exactly one subset of the right half. If the left part adds up to `s`, the whole group adds up to `k` exactly when the right part adds up to `k - s`.

```text
whole group  =  left part  +  right part
     k       =      s      +    k - s
```

So the plan is:

1. List the sums of **all** `2^mid` subsets of the left half.
2. List the sums of **all** `2^(n - mid)` subsets of the right half.
3. For each left sum `s`, **count** how many right sums equal `need = k - s`, and add that count.

This idea is called **meet in the middle**: two searches start from the two ends and meet at the cut.

Step 1 and step 2 are the pick/not-pick recursion from the lesson, run on one half at a time. The function gets the range `[i, end)` and the running sum, and stores the sum at each leaf:

```python
def collect_sums(a, i, end, s, out):
    if i == end:
        out.append(s)
        return
    collect_sums(a, i + 1, end, s + a[i], out)  # pick a[i]
    collect_sums(a, i + 1, end, s, out)  # skip a[i]
```

Use the leap of faith to trust it. **Promise:** `collect_sums(a, i, end, s, out)` appends `s + x` for every subset sum `x` of `a[i..end-1]`. At `i == end` the only subset of nothing is the empty one, with sum 0, so it appends `s`: the promise holds. For `i < end`, every subset of `a[i..end-1]` either contains `a[i]` or does not; the first call covers the ones that do (the sum already includes `a[i]`), the second covers the ones that do not. Every subset is covered exactly once.

Notice that the **empty** subset of a half is a leaf too: it is the path that skips every entry. It must stay. It stands for "this group takes nothing from this half", and many groups do that.

Step 3 needs a fast way to ask "how many right sums equal `need`?". There are two good tools from earlier stages:

- **Sort and binary search.** Sort the right sums. All copies of `need` then sit next to each other in one block. Lower bound finds the first position with a value `≥ need`; upper bound finds the first position with a value `> need`. The block size is the difference. In C++, `equal_range` gives both at once.
- **A hash map** from each right sum to how many times it appears. In Python, `Counter(right)` builds it in one line.

The C++, Java, C and JavaScript references sort and use the two bounds; the Python reference uses `Counter`, because Python's binary search in a loop of `10^6` steps is slow. Both give the same counts.

```cpp
sort(right.begin(), right.end());
long long total = 0;
for (long long s : left) {
    long long need = k - s;
    auto range = equal_range(right.begin(), right.end(), need);
    total += range.second - range.first;
}
```

#### Hand run from index 0

Let's run the first sample, `a = [2, -1, 3]`, `k = 2`. Here `n = 3`, so `mid = 1`: the left half is `[2]` and the right half is `[-1, 3]`.

Left half, the frames of `collect_sums(a, 0, 1, 0, left)`:

```text
collect_sums(i=0, s=0)      decide a[0] = 2
  collect_sums(i=1, s=2)    i == end: store 2        left = [2]
  collect_sums(i=1, s=0)    i == end: store 0        left = [2, 0]
```

Right half, the frames of `collect_sums(a, 1, 3, 0, right)`:

```text
collect_sums(i=1, s=0)          decide a[1] = -1
  collect_sums(i=2, s=-1)       decide a[2] = 3
    collect_sums(i=3, s=2)      store 2              right = [2]
    collect_sums(i=3, s=-1)     store -1             right = [2, -1]
  collect_sums(i=2, s=0)        decide a[2] = 3
    collect_sums(i=3, s=3)      store 3              right = [2, -1, 3]
    collect_sums(i=3, s=0)      store 0              right = [2, -1, 3, 0]
```

Sorted, the right sums are `[-1, 0, 2, 3]`. Now the matching:

```text
left sum 2:  need = 2 - 2 = 0   block of 0 in [-1, 0, 2, 3] has size 1   total = 1
left sum 0:  need = 2 - 0 = 2   block of 2 in [-1, 0, 2, 3] has size 1   total = 2
```

The answer is 2. Check it against the brute force: the first match is "left part `{2}`, right part empty", the group `{2}`. The second is "left part empty, right part `{-1, 3}`", the group `{-1, 3}`. Both matches use an **empty** part. Without the empty half-subsets, this sample would print 0.

#### Hand run on the second sample

`a = [1000000000, -1000000000, 0, 7, -7, 0]`, `k = 0`, `mid = 3`. The left half `[10^9, -10^9, 0]` has 8 subsets. Their sums, as the recursion stores them (pick first):

```text
0, 0, 1000000000, 1000000000, -1000000000, -1000000000, 0, 0
```

The right half `[7, -7, 0]` gives `0, 0, 7, 7, -7, -7, 0, 0`. Sorted: `[-7, -7, 0, 0, 0, 0, 7, 7]`.

Each left sum 0 needs 0: the block of zeros has size 4. There are 4 left sums equal to 0, so they add `4 · 4 = 16`. Each left sum `10^9` needs `-10^9`: block size 0. The same for `-10^9`. Total: 16. This is the trap of Observation 2 in action: the right half has **four** different subsets with sum 0, and each of them must be counted.

#### Wrong turns worth seeing

**Wrong turn 1: the full tree.** The plain pick/not-pick count over all `n` entries is correct and short. It passes every small test. On `n = 40` it would need `2^40` leaves and never finishes in time. **Lesson: `n ≤ 40` with subsets means "two halves of 20", not "one tree of 40".**

**Wrong turn 2: a yes/no binary search.** It is tempting to write:

```python
j = bisect_left(right, need)
if j < len(right) and right[j] == need:
    total += 1
```

This only answers "is `need` there?". It adds 1 even when the block of `need` holds four sums, as in the second sample, where it prints 4 instead of 16. With all 40 entries equal to 0 it prints `2^20` instead of `2^40`. **Lesson: when you count matches, you need the size of the block (upper bound minus lower bound), not just whether it exists.**

**Wrong turn 3: dropping the empty subset of a half.** Someone who builds the half sums with bitmasks may start the loop at `mask = 1`, thinking "a group must contain something". But the left part of a group can be empty, and so can the right part. Without them, every group that lies wholly inside one half is lost. The first sample prints 0 instead of 2. **Lesson: in a split, "nothing from this half" is one of the choices, and it is the choice that joins a half to the whole.**

**Wrong turn 4: 32-bit numbers.** In C++ or Java, an `int` sum of 20 entries of `10^9` is `2 · 10^10`, which wraps. An `int` count of `2^40` wraps too. The small samples pass, so this mistake hides until the big tests. **Lesson: the type is chosen by the biggest value, which we found in the questions.**

#### Why it is correct: a short proof

Let `L` be the list of left sums and `R` the list of right sums, both with repeats. Map each subset `G` of the whole list to the pair `(G ∩ left half, G ∩ right half)`. This is a one-to-one match between groups and pairs (one left subset, one right subset): every group gives exactly one pair, and every pair joins back into exactly one group. The group's sum is the sum of the two parts. So the number of groups with sum `k` is the number of pairs `(x, y)`, with `x` a left subset and `y` a right subset, such that `sum(x) + sum(y) = k`. For a fixed `x` with sum `s`, the good `y` are exactly the right subsets with sum `k - s`, and their number is the size of the block of `k - s` in `R`. Adding this over every `x`, which is every entry of `L`, gives the answer. Every entry of `L` and `R` is one subset (the recursion lists every subset exactly once, as we checked with the leap of faith), so nothing is counted twice and nothing is missed.

#### How deep, how fast, how much memory?

The recursion goes one level per entry of a half, so it is at most `20 + 1 = 21` frames deep. Each half makes `2^(h+1) - 1` calls for `h` entries: about `2 · 10^6` calls per half for `h = 20`.

Sorting `2^20` sums costs about `2^20 · 20 = 2 · 10^7` steps. Each of the `2^20` left sums does two binary searches of about 20 steps. So the total is around `10^8` simple steps in the worst case, well under a second in C++.

> **Note:** A small speed trick in the C++, Java, C and JavaScript references: they sort the **left** sums too. That is not needed for correctness. But then the values `need = k - s` come in decreasing order, so the binary searches walk through the right list in order, and the memory they touch is already in the processor's cache. On our machine this made the whole program about twice as fast. Correctness first, then speed: the plan stayed the same, only the order of work changed.

The memory is the two lists of sums: `2 · 2^20` numbers of 8 bytes, about 16 MB.

#### Why cut exactly in the middle?

Any cut is correct: the proof above never used where the cut is. The cut only changes the cost. With a left half of `h` entries, the work is about `2^h + 2^(n - h)`, plus the sorting. Try it for `n = 40`:

```text
h = 10:  2^10 + 2^30  =  about 1.07 · 10^9
h = 15:  2^15 + 2^25  =  about 3.4 · 10^7
h = 20:  2^20 + 2^20  =  about 2.1 · 10^6
```

The bigger half always decides the cost, so the best cut makes the halves equal. Cutting at 10 instead of 20 makes the program about 500 times slower, and the list of `2^30` sums would not even fit in memory. This is the same reason binary search cuts a range in the middle: an uneven cut leaves a big part to deal with.

For odd `n`, say `n = 39`, the halves are 19 and 20. It does not matter which one is bigger. Our code uses `mid = n / 2`, so the right half gets the extra entry.

One more check on the memory: why not keep **both** halves in hash maps, or skip the lists altogether? We need at least one of the two lists stored, because each left sum must look at all the right sums. Storing one list of `2^20` sums and streaming the other would also work: generate the left sums one by one and match each at once. The references store both lists because the code is simpler, and 16 MB is well within the limit.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `mid = n / 2`, so that for odd `n` the halves have `mid` and `n - mid` entries, both covered? Yes.
- Does `collect_sums` store a sum **only** at the leaf `i == end`, so each subset is stored once? Yes.
- Is the **empty** subset of each half stored? Yes: the path that skips everything reaches the leaf with sum 0.
- Are the right sums **sorted** before any binary search? Yes.
- Do we add the **block size** (upper bound minus lower bound), not 1? Yes.
- Are the sums, `need` and the total 64-bit? Yes.
- For `n = 1`, the left half is empty: `collect_sums(a, 0, 0, 0, left)` stores just 0. Does that work? Yes: the left part of every group is empty, and the count comes from the right half alone.

The Python, C++ and Java references keep `need`, `found` and `total` in named variables, so the dry run can show each match.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. First the leaves of the left half store 2 and 0, then the leaves of the right half store 2, -1, 3 and 0. Then each left sum looks for its partner on the right.

[[visual:split-search-dry-run]]

### What is the time complexity?

Each half of `h` entries makes `2^(h+1) - 1` calls, `O(2^h)`. Sorting the right sums costs `O(2^h · h)`, and the `2^h` pairs of binary searches cost `O(2^h · h)` too. With `h ≈ n / 2`, the time complexity is `O(2^(n/2) · n)`: about `2 · 10^7` steps for `n = 40`, against `1.1 · 10^12` leaves for the full tree. With a hash map instead of sorting, the matching is `O(2^(n/2))` on average.

### What is the space complexity?

The two lists hold `2^mid + 2^(n - mid)` sums: `O(2^(n/2))`, about `2 · 10^6` numbers for `n = 40`. The recursion uses at most 21 frames, `O(n)`.

### Interesting observations

- The full tree has `2^40` leaves; the two half trees have `2^20` each. We traded a **product** for a **sum** of work, at the price of memory for one list of sums.
- The recursion did not change at all. Only its range changed: `[0, mid)` and `[mid, n)` instead of `[0, n)`. A good recursive function takes its range as arguments, so it can be reused.
- The empty subset appears in three places: as a group (when `k = 0`), as the empty left part, and as the empty right part. The last two are what make the split work.
- Counting matches between two lists is a pattern from the sorting and hashing stages: sort and take block sizes, or count with a hash map. Meet in the middle simply produces the two lists.
- Values can be negative, so no pruning like "stop when the sum passes `k`" is safe here. A path that went past `k` can come back down with a negative entry.

### Common mistakes

- Running the full `2^n` tree for `n = 40`.
- A yes/no binary search (`binary_search`, `bisect` with an `==` check) that adds 1 instead of the block size.
- Starting the half masks at 1, or adding a check like "skip the empty subset", which loses every group inside one half.
- `int` sums (20 · `10^9` passes `2^31`) or an `int` answer (up to `2^40`).
- Forgetting to sort the right sums before binary searching them.
- Counting the empty group when `k ≠ 0`, or not counting it when `k = 0`. The recursion handles both correctly by itself: the empty group's sum is 0 and it is counted only if `k = 0`.

### Edge cases our tests check

`n = 1` (an empty left half); `k = 0` with no other zero-sum group; all zeros (the answer `2^40`, and `2^16` for the brute force); all equal values (`C(40, 20) = 137846528820`); pairs `v, -v`; values from only 3 numbers, which make big blocks of equal sums; odd `n`; the smallest and biggest `k`; sums past `2^31`; and answers of 0.

### Interview follow-ups

- "Print one group with sum `k`, not the count." Store the subset (or its mask) next to each sum. When a left sum finds a partner, join the two masks.
- "Count groups with sum **at most** `k`." Sort the right sums; for each left sum `s`, upper bound of `k - s` gives how many right sums are small enough. Same plan, one bound instead of two.
- "Find the group whose sum is **closest** to `k`." For each left sum, binary search the right sums for the values around `k - s` and keep the best difference.
- "What if all values are positive and `k` is small, say `k ≤ 10^5`?" Then a table of counts by sum works in `O(n · k)`; you will meet that idea in the next stage.
- "Can you make it faster than `O(2^(n/2) · n)`?" Yes: the sums of a half can be produced already sorted, by merging the sorted list with a copy shifted by the next entry, level by level. Then no sort is needed, and the matching can be done with two pointers in `O(2^(n/2))`.

**Reflection links a new idea to an old one: the pick/not-pick tree of the lesson lists every subset, and counting pairs in two sorted lists is old work from the sorting stage. Meet in the middle just cuts the tree at its waist, so two trees of `2^20` leaves do the job of one tree of `2^40`.**
