## Problem

**Given `n` season totals and up to 10 questions, answer each question "what is the `k`-th smallest total?" with quickselect. `k` is 1-based, equal totals count one by one, and the totals may be sorted, reversed or all equal.**

```text
Input                     Output
7 3                       18
52 18 75 18 90 41 66      52
1 4 7                     90
```

In increasing order the totals are `18 18 41 52 66 75 90`. Position 1 holds 18, position 4 holds 52, position 7 holds 90.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three questions matter: "is `k` counted from 1 or from 0?", "do equal values count separately?" and "what does the input look like at its worst?"

Let's break the statement into its **key parts**:

- We get one list of `n` totals and `q` questions.
- A question asks for the total at **position `k`** of the sorted list, counting from **1**.
- Equal totals take **separate positions**.
- The list is the same for every question.
- The function should use **quickselect**, and it may reorder its array, so each question gets a **fresh copy**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int kthSmallest(vector<int>& a, int k) {
    // the answer is the value that sorting would put at index k - 1
    // repeat: pick a random pivot value, split a[lo..hi] into < v, == v, > v
    //         keep only the part that contains index k - 1
}
```

We don't know every line yet. But we know it takes the array and `k` and returns one value.

### Questions about the input

- Is `k` 1-based? **Yes.** `k = 1` is the smallest, `k = n` the largest. In code we look for **index `k - 1`**.
- Can totals repeat? **Yes**, even all of them.
- Can the list already be sorted? **Yes**, or reversed. Our tests include both.
- How big? **`n` up to `7 · 10^4`, `q` up to 10**, totals up to `10^9` (they fit in `int`).

### Questions about the output

- One line per question, in the order asked? **Yes.**
- Can two questions ask the same `k`? **Yes**, and they print the same value.

> **Note:** The words "sorted, reversed or all equal" in the statement are a warning. They are exactly the inputs that make a careless quickselect slow. When a statement points at the worst inputs, the tests will contain them.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
totals 52 18 75 18 90 41 66,  k = 1, 4, 7   ->  18, 52, 90
```

**Why this example?** It is the first sample. It asks for the smallest, a middle one and the largest, so it checks both ends of the 1-based counting. The two 18s are equal, and the 1st smallest is one of them.

```text
totals 30 30 10 30 20,  k = 2, 3, 5   ->  20, 30, 30
```

**Why this example?** It is the second sample. Three totals are 30, so positions 3, 4 and 5 all hold 30. A method that throws away equal values, or that counts each value once, gets `k = 5` wrong.

```text
totals 10 20 30 40 50 60,  k = 1   ->  10
```

**Why this example?** The list is already sorted. The answer is obvious, but this is the list that makes a fixed-pivot quickselect slow. A good method must be fast here too.

We will use the first sample for the hand run.

Some observations:

- The answer to "position `k`" is the value that sorting puts at index `k - 1`. So **sorting once answers every question.**
- But we do not need the whole sorted order to answer one question. Pick any value `v` and count: if 3 totals are smaller than `v`, then `v` (if present) sits right after them in sorted order, at positions 4, 5, ... That alone tells us on which **side** the answer is.
- After one split we can **throw away** the side that does not hold the answer. That is the difference between quickselect and quick sort: quick sort recurses into **both** sides, quickselect into **one**.

### Brute force

Sort a copy once and read index `k - 1` for each question:

```python
s = sorted(marks)
for k in ks:
    print(s[k - 1])
```

This is `O(n log n + q)`. For `n = 7 · 10^4` it is about `1.1 · 10^6` comparisons, fast in every language. Here it is honestly a good solution, and it is our checker. Remember that, because the editorial will come back to it at the end.

So why learn quickselect? Because one question costs **`O(n)` expected** with quickselect, not `O(n log n)`. When the list is huge, or when only one value is needed, that matters. It is also the idea behind C++ `nth_element`, behind finding a median in linear time, and behind the next two problems. Here we practise it where the brute force can check every answer.

### Optimal

Quickselect, one round at a time. We keep a range `a[lo..hi]` that surely contains index `idx = k - 1`.

1. Pick a **random** index in `lo..hi` and let `v` be the value there.
2. Split `a[lo..hi]` into three parts with the three-way partition from the lesson: `a[lo..lt-1] < v`, `a[lt..gt] == v`, `a[gt+1..hi] > v`.
3. Decide:
   - `idx < lt`: the answer is smaller than `v`. Keep `lo..lt-1`.
   - `lt <= idx <= gt`: index `idx` holds a value equal to `v`. **The answer is `v`.** Stop.
   - `idx > gt`: the answer is bigger than `v`. Keep `gt+1..hi`.

The Python reference does the same thing with new lists instead of an in-place split, which is shorter in Python and just as fast there:

```python
def kth_smallest(a, k):
    while True:
        v = a[rng.randrange(len(a))]
        less = [x for x in a if x < v]
        same = a.count(v)
        if k <= len(less):
            a = less
        elif k <= len(less) + same:
            return v
        else:
            k -= len(less) + same
            a = [x for x in a if x > v]
```

In the list version, `k` itself shrinks when we go right: the `len(less) + same` totals we skip were all smaller than or equal to `v`, so the answer is the `(k - len(less) - same)`-th smallest of the bigger part. In the in-place version, the index `idx` never changes, because the parts stay inside the same array.

Here is one in-place round on the first sample, with the pivot value `v = 41`, so you can see the three parts form. It starts with `lt = 0`, `i = 0`, `gt = 6`.

```text
a[i]=52 > 41: swap a[0], a[6]   66 18 75 18 90 41 52   gt=5
a[i]=66 > 41: swap a[0], a[5]   41 18 75 18 90 66 52   gt=4
a[i]=41 == 41: i=1              41 18 75 18 90 66 52
a[i]=18 < 41: swap a[0], a[1]   18 41 75 18 90 66 52   lt=1, i=2
a[i]=75 > 41: swap a[2], a[4]   18 41 90 18 75 66 52   gt=3
a[i]=90 > 41: swap a[2], a[3]   18 41 18 90 75 66 52   gt=2
a[i]=18 < 41: swap a[1], a[2]   18 18 41 90 75 66 52   lt=2, i=3
```

Now `a[0..1] = 18 18` are smaller, `a[2..2] = 41` is equal, and `a[3..6]` are bigger, in no particular order. For `k = 4`, `idx = 3 > gt = 2`, so the next round works on `lo = 3`, `hi = 6` only. For `k = 3`, `idx = 2` is inside `lt..gt`, and the answer 41 is found after a single round. For `k = 1` or `k = 2`, the search moves to `a[0..1]`.

A complexity check before we go on. One round touches every value of the current range once. If the range halved every round, the total work would be `n + n/2 + n/4 + ...`, less than `2n`. A random pivot does not halve exactly, but it is rarely terrible, and that is the whole story of the expected `O(n)` below.

Why is it correct? Every total smaller than `v` comes before every total equal to `v` in sorted order, and those come before every total bigger than `v`. So the sorted positions of the `< v` part are 1 to `len(less)`, of the `== v` part `len(less) + 1` to `len(less) + same`, and the rest come after. Checking which interval contains `k` tells us which part holds the answer. The range always contains the answer, and it shrinks every round (at least the pivot's equal part leaves it), so the loop ends.

Let's run it by hand on the first sample, from the start of each question. The pivots below are the ones the Python reference really picks with its fixed seed.

```text
k = 1, a = 52 18 75 18 90 41 66
  v = 52: less = 18 18 41 (3), same = 1.  1 <= 3        -> left, a = 18 18 41
  v = 18: less = (0), same = 2.           1 <= 0 + 2    -> found 18

k = 4, a = 52 18 75 18 90 41 66
  v = 90: less = 52 18 75 18 41 66 (6).   4 <= 6        -> left
  v = 41: less = 18 18 (2), same = 1.     4 > 3         -> right, k = 4 - 3 = 1, a = 52 75 66
  v = 66: less = 52 (1).                  1 <= 1        -> left, a = 52
  v = 52: less = (0), same = 1.           1 <= 1        -> found 52

k = 7, a = 52 18 75 18 90 41 66
  v = 18: less = (0), same = 2.           7 > 2         -> right, k = 5, a = 52 75 90 41 66
  v = 66: less = 52 41 (2), same = 1.     5 > 3         -> right, k = 2, a = 75 90
  v = 90: less = 75 (1), same = 1.        1 < 2 <= 2    -> found 90
```

The answers are 18, 52 and 90, exactly the expected output. Notice how fast the list shrinks: for `k = 7` the second round already throws away four of the five totals.

Look at the first question's second round. The pivot is 18, and there are **two** 18s. With the three-way split both of them are in the equal part, and `k = 1` lands inside it at once.

### How fast is it?

On average a random pivot lands somewhere in the middle half of the sorted order, so each round keeps at most about three quarters of the range. The work is then about `n + 3n/4 + 9n/16 + ...`, at most `4n`. A careful count gives about `3.4n` comparisons on average for a middle `k`. So one question is **`O(n)` expected**, and ten questions are about `2.4 · 10^6` steps.

The worst case is still `O(n^2)`: a pivot that is always the smallest value removes only one item per round. With a random pivot, that needs bad luck at every round, which never happens in practice.

### The wrong turns

**Wrong turn 1: the 0-based slip.** "Sort and print `s[k]`." On the first sample it prints `s[1] = 18`, `s[4] = 66` and then crashes for `k = 7`, because `s[7]` is past the end. **Lesson: when a statement says "the `k`-th", write down at once "index `k - 1`".**

**Wrong turn 2: the `k`-th largest.** "The `k`-th from the end is at `n - k`." Index `n - k` is the `k`-th **largest**. On the first sample, `k = 1` gives 90 instead of 18. It is right only when the list is symmetric around the middle. **Lesson: the `k`-th smallest is index `k - 1`; the `k`-th largest is index `n - k`. Check with `k = 1` on a tiny list before you trust either.**

**Wrong turn 3: the last element as the pivot.** Many first versions copy the Lomuto partition with `pivot = a[hi]`. On random totals it is fast. On **sorted** totals with `k = 1`, the pivot is always the largest value of the range, it lands at `hi`, and the range shrinks by **one**: `n + (n - 1) + (n - 2) + ...`, about `n^2 / 2` comparisons. For `n = 7 · 10^4` that is `2.45 · 10^9` per question, and our tests ask ten. **Lesson: a fixed pivot turns quickselect into a slow sort on sorted or reversed input. Pick the pivot at random.**

**Wrong turn 4: a random pivot, but only two parts.** Lomuto puts values equal to the pivot on one side. If **all** totals are equal, every value equals the pivot, nothing is smaller, the pivot lands at `lo`, and again only one item leaves the range per round. Random choice does not help, because every choice is the same value. **Lesson: many equal keys need the three-way split, so that the whole equal block leaves the range at once.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we look for index `k - 1` (or keep a 1-based `k` consistently, as the Python list version does)? Yes.
- Is the pivot chosen at random inside `lo..hi`? Yes: `lo + rnd(hi - lo + 1)`.
- Is the partition three-way, so equal totals leave together? Yes.
- Does each question get a fresh copy of the totals? Yes: `vector<int> b = marks`, `marks.clone()`, `memcpy`. The select scrambles its array.
- Do we keep only **one** side each round? Yes, that is the whole point.

Our C++, Java and C references use a tiny fixed random generator (the same formula as the lesson), so every run is the same and easy to debug. The Python reference uses `random.Random(2026)`, and JavaScript uses `Math.random()`.

Is a fixed seed safe? Against our tests, yes: they were not built to fight one particular seed. But on a judge where other people can submit inputs against your code (Codeforces "hacks"), someone could read your seed and build a list that makes every pivot bad. There, seed the generator from the clock, for example with `chrono::steady_clock::now()` in C++. The answers do not change; only the pivots do.

No recursion is needed: quickselect keeps only one side, so a `while` loop that moves `lo` or `hi` replaces the recursive call. That also means no stack worries, even in the worst case.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame is one round, where the pivot either finds the answer or throws away one side.

[[visual:kth-dry-run]]

### What is the time complexity?

Each question is `O(n)` expected for quickselect, plus `O(n)` to copy the totals. With `q` questions the time complexity is `O(q · n)` expected: about `10 · 3.4 · 7 · 10^4 ≈ 2.4 · 10^6` steps here. Sorting once is `O(n log n + q)`, about `1.1 · 10^6` comparisons.

### What is the space complexity?

The copy of the totals: `O(n)`. The in-place select needs only a few variables more.

### Interesting observations

- **Here, sorting once is just as good.** With `q` up to 10, sorting once costs about `n log n ≈ 16n`, and ten quickselects cost about `34n`. Sorting even wins a little. Quickselect wins when you need **one** order statistic of a huge list, or when the list changes between questions. Knowing when the simpler tool is enough is part of the skill.
- C++ has quickselect built in: `nth_element(b.begin(), b.begin() + k - 1, b.end())` puts the right value at index `k - 1` in `O(n)` average time. Use it in contests; write it yourself in interviews.
- Java's `Arrays.sort(int[])` is a dual-pivot quick sort. It is fast on normal data, but special inputs can make it slow, which is why some contest solutions **shuffle** the array first, or sort an `Integer[]` or `long[]` with a different method. The lesson showed this attack.
- After the select, the in-place version leaves the array partly ordered: everything left of index `k - 1` is at most the answer, everything right of it is at least the answer. That is a free bonus the next problems use.
- The median is just `k = (n + 1) / 2` (for the lower median). That is the next problem.

### Common mistakes

- `s[k]` instead of `s[k - 1]`.
- Index `n - k`, which is the `k`-th largest.
- A fixed pivot (first or last element): `O(n^2)` on sorted or reversed totals.
- A two-way partition: `O(n^2)` when all totals are equal.
- Forgetting the copy. Selecting on the original `marks` still gives right answers here (the values do not change), but the original order is gone, and code that later needs it, for example to print each student's total, breaks.
- Recursing into both sides, which is quick sort, not quickselect.

### Testing against the brute force

The brute force is "sort and read index `k - 1`", which is easy to trust. Run both on many short random lists with values from 1 to 9, so that equal values are common, and ask every `k` from 1 to `n`. The 0-based and largest-instead-of-smallest bugs show up at once. The slow bugs do not show up on small lists at all, which is why our tests include sorted, reversed and all-equal lists of `7 · 10^4` totals.

### Edge cases our tests check

One student, two equal totals, all totals equal, the values 1 and `10^9`, sorted and reversed lists, increasing-then-decreasing lists, only `k = n`, the same `k` asked many times, every `k` from 1 to `n`, lists with only five different values, and ten questions on `7 · 10^4` totals.

### Interview follow-ups

- "The `k`-th largest." Look for index `n - k`, or the `(n - k + 1)`-th smallest.
- "The median of a list." `k = (n + 1) / 2` for the lower median. Next problem.
- "The `k` smallest values themselves, sorted." Quickselect for index `k - 1`, then sort only `a[0..k-1]`: `O(n + k log k)`. Two problems later.
- "Guaranteed `O(n)`, not just expected." The median-of-medians pivot gives worst-case `O(n)`; it is slower in practice and rarely asked to be coded.
- "Many questions, say `10^5` of them." Then sort once; quickselect per question would be `O(q · n)`.

**Reflection links a new idea to an old one: quickselect is quick sort that keeps only one side of each partition, and the two old dangers of quick sort, a fixed pivot and many equal keys, have the same two cures here: a random pivot and a three-way split.**
