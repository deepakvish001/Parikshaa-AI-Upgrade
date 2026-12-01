## Problem

**Vans stand at positions `p_i` on a straight road and a tanker stands at `x`. Order the vans by distance `|p_i - x|`, and on equal distance by van number. Print the number of the `k`-th van in this order and the total distance of the first `k` vans.**

```text
Input          Output
5 3 10         3 6
4 13 7 16 10
```

The distances are 6, 3, 3, 6 and 0. The order of calls is van 5, van 2, van 3, van 1, van 4. The third van is van 3, and the first three drive 0 + 3 + 3 = 6 metres.

## Understand The Problem

Let's not jump to code. This is a revision problem, so two ideas from the module are hiding inside it. The statement talks about vans and distances, not about sorting or selecting. Our first job is to see what is really asked.

> **Note:** Read the question once more and underline what is printed: **one** van number and **one** total. Nobody asks for the full order of all `n` vans. When a problem needs only one position of a sorted order, the selecting tool of this module may be enough, and it does less work than a full sort.

Let's break the statement into its **key parts**:

- There are `n` **vans**. Van `i` stands at `p_i`. Positions can be **negative** (west of the control room).
- The tanker stands at `x`. The **distance** of van `i` is `|p_i - x|`.
- The order of calls: **smaller distance first**, and on equal distance **smaller van number first**. This order is fixed and has no ties left.
- We need the **`k`-th** van of this order (counting from 1), and the **sum of the distances** of the first `k` vans.

Before any logic, let's write the shape of the function we will fill in:

```cpp
pair<int, long long> callVans(const vector<long long>& p, long long x, int k) {
    // return {number of the k-th van called, total distance of the k called vans}
}
```

We don't know the body yet. But we know the input, the output and their types.

### Questions about the input

- Can two vans stand at the same place? **Yes.** Then they have the same distance, and the van number decides.
- Can a van stand exactly at the tanker? **Yes.** Its distance is 0, so it is called first (unless a smaller-numbered van is also at distance 0).
- Can two vans at **different** places have the same distance? **Yes**: one east and one west of the tanker, like positions 7 and 13 around `x = 10`.
- Can `k` be 1? Can `k` be `n`? **Yes** to both.
- Are the positions given in any order? **No** order at all.

### Questions about the numbers

- How big can a distance be? **`10^9 - (-10^9) = 2 · 10^9`.** That is just below `2^31 - 1 = 2147483647`, so it fits in an `int`, but with almost no room. Anything we build from it, a sum or a product, does not fit.
- How big can the total be? **`10^5 · 2 · 10^9 = 2 · 10^14`.** 64 bits again.
- Can the total be 0? **Yes**, when the `k` nearest vans all stand at the tanker.

### Questions about the output

- Two numbers on one line? **Yes**: the van number, then the total.
- Is the van number 1-based? **Yes**, vans are numbered `1` to `n`.

> **Note:** In C++ and Java, `long key = d * 131072 + i;` with an `int` `d` is a classic trap. The right side is computed in `int` first and wraps, and only the wrapped value is copied into the `long`. Make `d` a `long` (or write `(long) d * 131072`) **before** you multiply.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

The order of calls has two rules, distance first and van number second. Comparing with two rules at every step is fiddly. A cleaner way is to turn both rules into **one number**, a **key**, so that a smaller key always means "called earlier".

Van numbers are at most `10^5`, which is less than `2^17 = 131072`. So we can glue the index (`i = van number - 1`) under the distance:

```text
key(i) = |p_i - x| * 131072 + i
```

If two vans have different distances, the distance part decides, because the index part is always less than 131072 and cannot make up a full step of the distance. If the distances are equal, the index part decides. So comparing keys is exactly the order of calls, and **all keys are different**. From a key we get both parts back: the distance is `key // 131072` and the index is `key % 131072`.

For the first sample:

```text
van   position   distance   key
1     4          6          6 * 131072 + 0 = 786432
2     13         3          3 * 131072 + 1 = 393217
3     7          3          3 * 131072 + 2 = 393218
4     16         6          6 * 131072 + 3 = 786435
5     10         0          0 * 131072 + 4 = 4
```

Sorted, the keys are `4, 393217, 393218, 786432, 786435`: vans 5, 2, 3, 1, 4. The third key is `393218`, van `2 + 1 = 3`.

The largest key is about `2 · 10^9 · 131072 ≈ 2.6 · 10^14`, far below `2^63`, so it fits in 64 bits. It even fits exactly in a JavaScript number, which is exact below `2^53 ≈ 9 · 10^15`.

Let's look at three examples before we look for speed.

```text
n = 2, k = 1, x = 0, p = [-3, 3]   ->  1 3
```

**Why this example?** It is the smallest tie. Both vans are 3 m away, one on each side. The rule says the smaller number wins, so van 1 is first. A solution that breaks ties by position also picks van 1 here (it is at -3), so this example alone cannot catch that mistake. The first sample can: there van 3 has the smaller position but van 2 has the smaller number.

```text
n = 3, k = 3, x = -1000000000, p = [1000000000, -1000000000, 0]   ->  1 3000000000
```

**Why this example?** It has the biggest distance, `2 · 10^9`, and a total of `3 · 10^9`, which passes `2^31 - 1`. The keys pass it too. It is our second sample, and it is the test that catches 32-bit arithmetic.

```text
n = 4, k = 2, x = 5, p = [5, 5, 5, 5]   ->  2 0
```

**Why this example?** Every distance is 0, so only the van numbers decide, and the answer is simply van `k`. The total is 0. It checks that the tie-break is applied, and that a zero total is printed as `0`.

Some observations:

- **Observation 1:** with the key, the problem is "find the `k`-th smallest of `n` different numbers". The story is gone.
- **Observation 2:** the `k` called vans are exactly the vans whose key is **at most** the `k`-th key. So once we know the `k`-th key, one more pass gives the total.
- **Observation 3:** we never need the order among the first `k` vans, or among the rest. We only need the `k`-th one.

### Brute force

The first idea is to sort. Sort the keys, take the one at index `k - 1`, and add the distances of the first `k` keys.

```python
keys = sorted(abs(p[i] - x) * SHIFT + i for i in range(n))
kth = keys[k - 1]
total = sum(v // SHIFT for v in keys[:k])
```

This is correct, and with `O(n log n)` it is fast enough for `n = 10^5`. It is our `brute.py`. It does more work than needed: it puts all `n` vans in order when we need one position.

There are slower ideas that learners do write, and they are worth seeing:

- **`k` rounds of "find the nearest left".** Each round scans all vans for the smallest key not yet taken. That is `O(n · k)`. For `n = 10^5` and `k = 5 · 10^4` it is `5 · 10^9` steps, far too slow.
- **Counting the rank of every van.** For each van, count how many vans have a smaller key; the van with rank `k - 1` is the answer. That is `O(n^2)`, `10^10` steps.

**Lesson: once the question is "the `k`-th", either sort (`n log n`) or select (`n` on average). Anything that scans all vans once per van is too slow.**

### Optimal

Quickselect, from the quick sort chapter, finds the `k`-th smallest without sorting everything. Pick a **pivot** key. Split the keys into the ones **smaller** than the pivot and the ones **bigger** than it. (All keys are different, so no key is equal to the pivot except the pivot itself.) Let `smaller` be how many keys are smaller. Then:

- if `k ≤ smaller`, the `k`-th key is among the smaller keys, and it is the `k`-th of them;
- if `k = smaller + 1`, the pivot itself is the `k`-th key;
- otherwise it is among the bigger keys, and it is the `(k - smaller - 1)`-th of them.

```python
def select_kth(keys, k):
    pivot = keys[rng.randrange(len(keys))]
    low = [v for v in keys if v < pivot]
    smaller = len(low)
    if k <= smaller:
        return select_kth(low, k)
    if k == smaller + 1:
        return pivot
    high = [v for v in keys if v > pivot]
    return select_kth(high, k - smaller - 1)
```

Use the leap of faith to trust it. **Promise:** `select_kth(keys, k)` returns the `k`-th smallest of `keys`, for `1 ≤ k ≤ len(keys)`. The pivot splits `keys` into `low` (all smaller), the pivot, and `high` (all bigger). In sorted order, `low` fills positions `1..smaller`, the pivot sits at position `smaller + 1`, and `high` fills the rest. So each of the three cases hands the question to a list where the answer truly lives, with the right `k`. Each call works on a strictly shorter list, so the recursion ends. The base of the recursion is the second case: the pivot is the answer. A list of length 1 always ends there, because then `smaller = 0` and `k = 1`.

Unlike quick sort, quickselect recurses into **one** side only. That is where its speed comes from.

The C++, Java, C and JavaScript references do the same split **in place**, with the Lomuto partition from the quick sort chapter: swap a random key to the end, move every smaller key to the front, put the pivot right after them, and recurse on one part of the array.

After `select_kth`, Observation 2 gives the rest:

```python
van = kth % SHIFT + 1
total = sum(v // SHIFT for v in keys if v <= kth)
```

#### Hand run from index 0

Let's run the first sample: `p = [4, 13, 7, 16, 10]`, `x = 10`, `k = 3`.

First the keys, from index 0:

```text
i = 0: d = |4 - 10| = 6,   key = 786432
i = 1: d = |13 - 10| = 3,  key = 393217
i = 2: d = |7 - 10| = 3,   key = 393218
i = 3: d = |16 - 10| = 6,  key = 786435
i = 4: d = |10 - 10| = 0,  key = 4
```

Now the frames of `select_kth`. Our references use a random generator with a fixed seed, so the run is the same every time. On this sample the Python reference picks the pivot `393218` at once:

```text
select_kth([786432, 393217, 393218, 786435, 4], k=3)
  pivot 393218 (van 3, 3 m)
  low = [393217, 4], smaller = 2
  k = 3 = smaller + 1  ->  return 393218
```

So `kth = 393218`: van `393218 % 131072 + 1 = 2 + 1 = 3`. The keys at most `393218` are `393217`, `393218` and `4`, with distances 3, 3 and 0: the total is 6. The output is `3 6`, as expected.

What if the pivot had been the key `786432` (van 1)? Then `low = [393217, 393218, 4]`, `smaller = 3`, and `k = 3 ≤ 3`, so the call goes down into `low` with `k = 3`. In that smaller list, a pivot like `4` gives `smaller = 0`, and the call goes into `high = [393217, 393218]` with `k = 3 - 0 - 1 = 2`. There, pivot `393217` gives `smaller = 0`, and again we go right with `k = 1`, to the list `[393218]`, which returns `393218`. A longer path, the same answer. This is the leap of faith at work: every call keeps its promise, whatever pivot it gets.

#### Hand run on the second sample

`p = [1000000000, -1000000000, 0]`, `x = -1000000000`, `k = 3`.

```text
i = 0: d = 2000000000, key = 2000000000 * 131072 + 0 = 262144000000000
i = 1: d = 0,          key = 1
i = 2: d = 1000000000, key = 1000000000 * 131072 + 2 = 131072000000002
```

With `k = n = 3`, the answer is the biggest key, `262144000000000`: van 1. Every key is at most it, so the total is `2000000000 + 0 + 1000000000 = 3000000000`. Two values here pass `2^31 - 1`: the keys of vans 1 and 3, and the total.

#### Wrong turns worth seeing

**Wrong turn 1: ties by position.** "Nearest first, and on a tie the one more to the west" sounds reasonable, and it is what you get if you sort by `(distance, position)`. But the statement says van **number**. In the first sample, van 3 at position 7 and van 2 at position 13 are both 3 m away; by position van 3 comes first and the answer becomes van 2. **Lesson: the tie-break is part of the order. Put it into the key, exactly as written.**

**Wrong turn 2: `k` counted from 0.** After sorting, `keys[k]` is the `(k + 1)`-th van. The samples catch it, and with `k = n` it even reads past the end of the list. **Lesson: a statement's "k-th" counts from 1; an array counts from 0. Convert once, in one place.**

**Wrong turn 3: `int` arithmetic.** The distance fits in an `int`, so it is easy to believe the rest does too. But `d * 131072` with an `int` `d` wraps for any `d` of `16384` or more, and the wrapped keys are in a nonsense order, so a far van can look near. The total of the second sample, `3 · 10^9` metres, does not fit either. **Lesson: overflow often does not crash; it quietly gives a believable wrong number.**

**Wrong turn 4: a fixed pivot.** The quick sort chapter warned about this. If quickselect always takes the last key as its pivot, and the keys arrive sorted, the pivot is always the biggest key: every round removes one key only. To find the smallest key among `10^5` sorted keys it does about `n^2 / 2 = 5 · 10^9` comparisons. Sorted input is not rare at all: here it happens whenever the vans stand in a row going away from the tanker. Our anti tests are exactly that. **Lesson: pick the pivot at random (or shuffle once), so that no fixed input is bad for you.**

#### Why is it fast on average?

With a random pivot, the pivot's position in sorted order is equally likely to be anywhere. Half of the time it lands in the middle half, and then the part we keep has at most `3/4` of the keys. So, on average, every two rounds shrink the list to at most `3/4` of its length. The work of a round is the length of its list, so the total work is at most about

```text
2 * (n + 3n/4 + 9n/16 + ...) = 2 * 4n = 8n
```

which is `O(n)`. The real constant is smaller (about `2n` to `3.4n` comparisons, depending on `k`), but the point is that it is linear, not `n log n` and not `n^2`. The recursion depth is `O(log n)` on average, about 40 frames for `10^5` keys, so no stack worries.

#### Why 131072, and not 100000?

Any multiplier bigger than the largest index works, because the index part must never reach one step of the distance part. Index `i` goes up to `99999`, so `100000` would work too. We used `2^17 = 131072` because then `key // SHIFT` and `key % SHIFT` are just bit shifts and masks, which some languages compute faster, and because it is easy to check: `10^5 < 2^17`. What would break is a multiplier like `1000`: then the van with index 1500 at distance 3 gets `3 * 1000 + 1500 = 4500`, which is bigger than the key of a van at distance 4, and the order is wrong.

#### Why the key also helps quickselect

There is a second, quieter reason to build distinct keys. Suppose we ran quickselect on the **distances** alone. Many vans can share one distance; in our anti tests 10^5 vans share only about 200 distances. With equal values, the split "smaller / pivot / bigger" is no longer a clean three-way cut: values equal to the pivot must go somewhere. A two-way Lomuto split puts them all on one side, and if the array is full of equal values, every round removes only the pivot. That is the `n^2` behaviour again, now caused by duplicates instead of a bad pivot. The quick sort chapter fixed this with a three-way split (smaller, equal, bigger).

Our keys are all different, so this problem never appears: the pivot is the only key equal to itself. And the tie-break comes for free, because it is already inside the key. One idea solved two problems.

Here is a small case to feel it. Take `x = 0` and the positions `[2, -2, 2, -2, 0]`. The distances are `2, 2, 2, 2, 0`. With `k = 3`, the call order is van 5 (0 m), then vans 1, 2, 3, 4 (all 2 m, by number). The third van is van 2. As keys:

```text
van 1: 2 * 131072 + 0 = 262144
van 2: 2 * 131072 + 1 = 262145
van 3: 2 * 131072 + 2 = 262146
van 4: 2 * 131072 + 3 = 262147
van 5: 0 * 131072 + 4 = 4
```

Sorted: `4, 262144, 262145, 262146, 262147`. The third key is `262145`, van 2, and the total is `0 + 2 + 2 = 4`. If we had selected on distances, we would know that the third distance is 2, but not **which** of the four vans at distance 2 is the third call. The key answers both questions in one go.

#### How deep, how fast, how much memory?

Building the keys is one pass, `O(n)`. Quickselect is `O(n)` on average. The final pass for the total is `O(n)`. On `10^5` vans this is a few million steps in every language. The Python reference copies the lists in each call (`low` and `high`), which costs memory proportional to the current list, about `n` numbers at most at a time. The in-place references keep two arrays: the keys and a working copy that quickselect is allowed to shuffle.

> **Note:** The references keep the original `keys` array untouched and run quickselect on a copy. The final pass then reads the keys in their input order. That is not needed for correctness here (the sum does not care about order), but it is a good habit: a function that rearranges your data should get a copy you do not need again.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the key computed in 64 bits, with the distance widened **before** the multiplication? Yes.
- Is the key `distance * 131072 + index`, with the 0-based index? Yes.
- Is the pivot chosen at random? Yes, with a fixed seed so the runs repeat.
- Does each call go into **one** side only, with `k` shifted by `smaller + 1` when it goes right? Yes.
- Is the van number `key % 131072 + 1`? Yes.
- Is the total the sum over keys **at most** the `k`-th key, in 64 bits? Yes.
- For `n = 1`, the only key is the pivot, `smaller = 0` and `k = 1`. Does it return at once? Yes.

C++ has `nth_element` in the standard library, which is quickselect. It would also be correct. The references write the selection by hand, because the point of this revision is to see the recursion.

[[code-tabs]]

Notice how short this part is. The real work was in the thinking: one key for two rules, and one side of the split.

## Testing / Reflection

Let's watch the code on the first sample. First each van gets its key, then quickselect picks a pivot, counts the smaller keys, and sees that the pivot is the third key.

[[visual:vans-dry-run]]

### What is the time complexity?

Building the keys and the final total are `O(n)`. Quickselect with a random pivot is `O(n)` on average and `O(n^2)` in the unluckiest case, which a random pivot makes extremely unlikely. So the time complexity is `O(n)` on average. Sorting would be `O(n log n)`; the slow ideas above are `O(n · k)` and `O(n^2)`.

### What is the space complexity?

`O(n)` for the keys and the working copy. The recursion is `O(log n)` frames deep on average.

### Interesting observations

- A **composite key** turns "compare by A, then by B" into one number. It works whenever B has a known bound: multiply A by something bigger than B's largest value.
- The `k` smallest keys are exactly the keys up to the `k`-th one. Selecting one element also tells us a whole set.
- The in-place quickselect leaves the `k` smallest keys at the front of the array, in some order. We did not need that here, but it is a free gift: the first `k` cells are the called vans.
- The same problem in the real world would ask again and again for new tankers. With many questions on one fixed set of vans, sorting once (or a better structure) pays off. With one question, selecting is enough.

### Common mistakes

- Breaking ties by position, or not breaking them at all.
- Treating `k` as 0-based.
- `int` for the key (even when the distance itself fits) or for the total.
- A fixed pivot (first or last key) on sorted input.
- Recursing into both sides, which turns quickselect back into quick sort.
- A multiplier too small for the index part of the key.

### Edge cases our tests check

One van; a van right at the tanker; two vans tied on opposite sides; all vans at one point (only numbers decide); `k = 1` and `k = n`; distances of `2 · 10^9` and totals of `6 · 10^9`; vans already in order of distance, including `10^5` of them in a row going away from the tanker; and many ties in a small range around `x`.

### Interview follow-ups

- "Print the numbers of all `k` called vans in call order." Select the `k`-th key, keep the keys up to it, and sort only those `k` keys: `O(n + k log k)`.
- "Many tankers, one question each, same vans." Sort the vans by position once; for each tanker the nearest `k` form a window around `x` in that order, which two pointers can grow. That is `O(log n + k)` per question.
- "What if positions arrive one by one and we must always know the `k` nearest so far?" Keep a max-heap of size `k` with the `k` best keys; each new van is compared with the top. `O(log k)` per van.
- "What if the tie-break were the larger van number?" Use `distance * 131072 + (131071 - i)`, or flip the index part in any other way that reverses its order. The rest of the code does not change, which is the nice thing about keeping the whole order inside one key.
- "What if a van may refuse, and we must skip refused vans?" Remove them before building the keys. Selection then runs on the vans that are left, and `k` must be at most their count; check that and say so in the output.
- "Guarantee `O(n)` in the worst case." The median-of-medians pivot gives that, at a bigger constant. In practice a random pivot is used.

**Reflection: this problem joined two tools of the module. A composite key turned a two-rule order into plain numbers, and quickselect, a recursion that keeps only one side of its split, picked the `k`-th of them without sorting the rest.**
