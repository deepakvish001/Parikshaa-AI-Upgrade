## Problem

**We get `n` parcel weights, each from `0` to `1000000`, and up to `50` questions `k`. For each question we must return the weight of the `k`-th lightest parcel, counting parcels of equal weight one by one, inside a function `kthSmallestValues(a, ks)`.**

```text
Input                Output
7 3                  1
4 1 4 0 9 4 1        4
3 6 1                0
```

In a line from lightest to heaviest the parcels are `0 1 1 4 4 4 9`. Place `3` holds `1`, place `6` holds `4`, and place `1` holds `0`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here two small answers, "are repeats counted?" and "how big is a weight?", decide the whole method.

Let's break the statement into its **key parts**:

- We get `n` **weights**. Many of them can be equal.
- A question `k` asks for a **place in a line**. Put every parcel in a line from lightest to heaviest, then read place `k`. Places start at `1`, not `0`.
- Parcels of equal weight are counted **one by one**. In `0 0 5`, places `1` and `2` both hold `0`. This is important: we are not asking for the `k`-th **different** weight.
- There are up to `50` questions on the **same** weights. The weights never change between questions.
- The answers are printed in the **order of the questions**, one per line.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    // prepare something from a, once
    // for every k in ks, find the weight at place k
    return answers;
}
```

We don't know the body yet. But we know what goes in (the weights and the questions), what comes out (one weight per question), and that the work splits into two parts: **something done once**, and **something done per question**.

### Questions about the array of weights

- Can it be empty? **No**. There is at least 1 parcel.
- How long can it be? **Up to 10^5 parcels.**
- Is it sorted? **No**. The weights come in the order the parcels arrived.
- Can weights repeat? **Yes**, often. That is the heart of the problem.

### Questions about each weight

- Can a weight be negative? **No**.
- Can it be `0`? **Yes**. An empty envelope weighs `0`, so box `0` is a real box.
- What is the biggest weight? **1000000.** Small enough to have one box per weight.

> **Note:** These questions are short, but each answer can change the method. If weights went up to `10^9`, one box per weight would be impossible, and we would need a different tool.

### Questions about the questions

- How many? **At most 50.**
- Can `k` be `1`? **Yes**: the lightest parcel.
- Can `k` be `n`? **Yes**: the heaviest parcel.
- Can `k` be bigger than `n`, or `0`? **No**. So every question has an answer.
- Can the same `k` be asked twice? **Yes**. Each question must be answered on its own.

### Questions about the output

- One weight per question, on its own line, in the order the questions were given.
- Every answer is one of the weights in the input. We never invent a new number.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, we write the line of parcels from lightest to heaviest, so we can read the answer with our eyes.

```text
weights 0 0 5,  k = 1 2 3
line:   0 0 5   ->  0 0 5
```

**Why this example?** It is the smallest example with a repeat. Places `1` and `2` both hold `0`. If our method counts each weight only once, it breaks right here.

```text
weights 4 1 4 0 9 4 1,  k = 3 6 1
line:   0 1 1 4 4 4 9   ->  1 4 0
```

**Why this example?** It is random-looking, has weights that come once, twice and three times, and uses the weight `0`. Place `3` is the **last** `1`, and place `6` is the **last** `4`. Those "last copy" places are where an off-by-one mistake shows.

```text
weights 7 7 7 7 7,  k = 1 5
line:   7 7 7 7 7   ->  7 7
```

**Why this example?** Every parcel has the same weight, so every place holds `7`. A method that counts different weights finds only one weight and has no answer for `k = 5`.

```text
weights 10 20 30,  k = 3 3
line:   10 20 30   ->  30 30
```

**Why this example?** The same question twice. The second answer must not depend on the first.

We will use the second example, `4 1 4 0 9 4 1` with questions `3 6 1`, for our hand runs. It has every kind of repeat, the weight `0`, and three questions with different answers. It is small enough to keep in our head.

Some observations:

- The answer is a weight from the input, and the order of the input does not matter. Only **how many parcels have each weight**.
- Place `k` is reached when we have passed `k` parcels. If we walk the weights from light to heavy and keep a **running total** of parcels passed, the answer is the first weight where that total reaches `k`.
- The questions share the same weights. So anything we prepare from the weights can be **made once** and used for all `50` questions.

### Brute force

Let's start from index 0 with the most direct idea, the one we would do by hand: to find place `k`, take out the lightest parcel, then the next lightest, and so on, `k` times. The last one we took out is the answer.

On `4 1 4 0 9 4 1` with `k = 3`:

- Take 1: the lightest is `0`. Left: `4 1 4 9 4 1`.
- Take 2: the lightest is `1`. Left: `4 4 9 4 1`.
- Take 3: the lightest is `1`. Left: `4 4 9 4`. We took `3` parcels, and the last was `1`. Answer `1`.

In code:

```python
def kth_by_taking_out(a, k):
    left = list(a)
    for _ in range(k):
        light = min(left)
        left.remove(light)
    return light
```

This is correct, and it handles repeats without any thought, because each copy is a separate parcel. But each `min` and each `remove` walks the whole list. One question can take `k` steps of `n` work each, about `n * k`. With `n = 10^5` and `k = 10^5` that is `10^10` steps, for **one** question. Far too slow.

What could be better? Let's think about the boxes of time:

- `O(n log n)` usually means sorting. Sorting would build the line of parcels directly, but sorting comes in stage S3, and we have a better fit here anyway.
- `O(n + top)` means one pass to count and one walk over the possible values. That is exactly what a **count array** gives us, and the weights are small enough for it.

> **Note:** Don't decide too early which idea will work. Write down every idea that fits the limits, then try each one on your example.

### Optimal

The brute force keeps finding "the lightest parcel left". A **count array** answers that at once, for every weight. Make `top + 1` boxes, where `top` is the biggest weight, and do `cnt[x] += 1` for every parcel. Now box `v` says how many parcels weigh exactly `v`.

For our example, `top = 9`, so we make 10 boxes. After counting:

```text
v:    0 1 2 3 4 5 6 7 8 9
cnt:  1 2 0 0 3 0 0 0 0 1
```

Read the boxes from left to right, and you are reading the line of parcels: one `0`, two `1`s, three `4`s, one `9`. **Walking the count array from small to large is walking the sorted line, box by box, without building it.**

Now, place `k`. Walk the boxes from `0` and keep `run`, the number of parcels we have passed. At box `v`, we pass all `cnt[v]` parcels of weight `v`, so `run += cnt[v]`. The moment `run >= k`, place `k` is inside this box, and the answer is `v`.

Let's run it by hand, from box `0`, for `k = 3`:

- `v = 0`: `run = 0 + 1 = 1`. `1 >= 3`? No.
- `v = 1`: `run = 1 + 2 = 3`. `3 >= 3`? Yes. Answer `1`.

For `k = 6`, starting again from `run = 0`:

- `v = 0`: `run = 1`. No.
- `v = 1`: `run = 3`. No.
- `v = 2`, `v = 3`: `cnt = 0`, `run` stays `3`. No.
- `v = 4`: `run = 3 + 3 = 6`. `6 >= 6`? Yes. Answer `4`.

For `k = 1`:

- `v = 0`: `run = 1`. `1 >= 1`? Yes. Answer `0`.

The answers are `1 4 0`. They match the line `0 1 1 4 4 4 9` we wrote by hand.

Why is this always right, and not only on our example? Think of box `v` as a block of `cnt[v]` places in the line. Box `0` fills places `1` to `cnt[0]`. Box `1` fills the next `cnt[1]` places, and so on. After box `v`, `run` is the last place filled so far. So when `run` first reaches `k`, place `k` was filled by this very box, and every parcel in this box weighs `v`. An empty box fills no places, which is why it never changes `run` and can never be the answer. And because `k <= n` and the boxes together fill all `n` places, the walk always stops before it runs out of boxes.

Now let's look at the wrong turns, because each one is a mistake learners really make.

**Wrong turn 1: counting boxes, not parcels.** A quick version writes `run += 1` for every full box, thinking "one more weight passed". On our example for `k = 3`, it passes box `0` (run `1`), box `1` (run `2`), box `4` (run `3`), and answers `4`. **But that is the wrong answer!** It found the 3rd **different** weight. The two parcels of `1` gram were counted as one. **Lesson: a box holds `cnt[v]` parcels, so the total grows by `cnt[v]`, not by `1`.**

**Wrong turn 2: `>` instead of `>=`.** If we stop when `run > k`, then for `k = 3` the total `3` at box `1` is not enough, and we walk on to box `4`, where `run = 6`. We answer `4`, the weight at place `4`. Place `3` was the **last** parcel of weight `1`, and `run == k` means exactly that: the `k`-th parcel is the last one in this box. Worse, for `k = n` the total never goes past `n`, so the walk ends with no answer. **Lesson: "we have passed at least `k` parcels" is `run >= k`.**

**Wrong turn 3: one total for all questions.** If `run` is made once, before the loop over questions, the second question starts with the total from the first. For the questions `3 3`, the second walk begins with `run = 3` and stops at the very first full box. **Lesson: everything that belongs to one question is made inside the loop over questions.**

Let's recap what we found:

1. Count the weights once: `cnt` of size `top + 1`.
2. For each question, set `run = 0` and walk `v` from `0` to `top`.
3. Add `cnt[v]` to `run`, and stop at the first `v` with `run >= k`.

In pseudocode:

```text
top = largest weight
cnt = top + 1 boxes of 0
for x in a: cnt[x] += 1
for k in ks:
    run = 0
    for v = 0 .. top:
        run += cnt[v]
        if run >= k: answer v, stop this walk
```

Is it fast enough? Counting is `O(n)`. Each walk is at most `top + 1`, about `10^6` steps, and there are at most `50` walks, so about `5 * 10^7` simple steps. In C++, Java, C and JavaScript that is well inside the time limit.

> **Note:** In Python, `5 * 10^7` loop steps is slow. Empty boxes never change `run`, so the Python code first makes a short list of the full boxes, once, and each question walks only that list. The idea is the same; we just skip boxes that add `0`. The C++ and Java code do the same skip with `continue`.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the count array size the largest weight **+ 1**? Yes, so the heaviest parcel has a box.
- Do we add `cnt[v]`, not `1`? Yes, every parcel counts.
- Is the stop test `run >= k`? Yes, so the last copy of a weight is found.
- Is `run` set to `0` at the start of every question? Yes, inside the loop over `ks`.
- Can `run` overflow? No. It is at most `n = 10^5`, far below the `int` limit.
- Is every question answered? Yes, because `k <= n` and the walk reaches every box.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the walks on the first sample: for each question the running total climbs box by box until it reaches `k`.

[[visual:kth-walk-dry-run]]

### What is the time complexity?

Finding `top` and counting take `O(n)`. Each question walks at most `top + 1` boxes, so `q` questions take `O(q * top)`. In all, the time complexity is `O(n + q * top)`, about `5 * 10^7` steps at most.

### What is the space complexity?

`O(top)` extra for the count array, about 4 MB of `int` when `top = 1000000`.

### Interesting observations

- The count array **is** the sorted line, written in a short form: "one `0`, two `1`s, three `4`s". We never sort, and we never build the line.
- The work done once (counting) is shared by every question. This split, "prepare once, answer many", comes back again and again.
- The running total at box `v` is "how many parcels weigh `v` or less". The answer to place `k` is the first `v` where that total reaches `k`.
- The same walk finds the lightest parcel (`k = 1`), the heaviest (`k = n`), and the middle one (`k = (n + 1) / 2`, the median).

### Common mistakes

- Adding `1` per full box instead of `cnt[v]`, which finds the `k`-th **different** weight.
- Stopping at `run > k`, which gives place `k + 1` when place `k` is the last copy of a weight, and gives no answer at all for `k = n`.
- Making `run` once for all questions, so later answers come out too small.
- Making `top` boxes instead of `top + 1`, so the heaviest parcel writes outside the array.
- Clearing or rebuilding the count array for every question. It is correct, but it wastes time: the weights never change.

### Edge cases our tests check

One parcel; the weights `0` and `1000000`; all parcels the same weight; all weights different with `k = n`; places that are the last copy of a weight and the first copy of the next; the same question asked several times; and long inputs of `100000` parcels with `50` questions.

### Related problems

- `values-seen-k-times`: the same count array, a different test on each box.
- `how-many-unique`: walk the boxes and count the full ones; that is the "different weights" count from wrong turn 1, used on purpose.
- `most-common-mark`: walk the boxes and keep the biggest one.

### Interview follow-ups

- "There are `10^5` questions." Walking `10^6` boxes per question is now too slow. Make the running totals once, in one walk, and store them in a second array; then each question is a search in that sorted array of totals. You will learn the fast search, binary search, in stage S3.
- "The weights go up to `10^9`." One box per weight is impossible. Sort the weights once, and place `k` is simply `s[k - 1]`.
- "Give the `k`-th heaviest instead." Walk the boxes from `top` down to `0`, or ask for place `n - k + 1`.

**Reflection links a new idea to an old one: a count array is a sorted list in short form, and a running total over it turns "the `k`-th one" into "the first box where the total reaches `k`".**
