## Problem

**A group of `n` students splits into `floor(n / 2)` and `floor(n / 3)` students while it has at least 2 students. Groups of 0 or 1 stop and are leaves. For each `n`, count the leaves of the tree. Write it as a recursive function `countLeaves(n)`.**

```text
Input    Output
2        1
1        4
6
```

`1` cannot split: it is the only leaf. `6` splits into `3` and `2`; `3` splits into `1` and `1`; `2` splits into `1` and `0`. The leaves are 1, 1, 1 and 0: 4 leaves.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the question that decides everything is: "which groups are leaves?" The answer is "0 **and** 1". Half of the wrong answers to this problem come from forgetting one of the two.

Let's break the statement into its **key parts**:

- A group **splits only if it has at least 2 students**.
- The two parts are `n / 2` and `n / 3`, both **rounded down** (integer division).
- The parts do not add up to `n`. Students drop out. That is fine; we never need to account for them.
- A **leaf** is a group of size **0 or 1**. A group of 0 is still a leaf: it is drawn in the tree.
- We count **leaves only**, not all the groups.
- `countLeaves` must be **recursive**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int countLeaves(int n) {
    // base case: a group that cannot split is one leaf
    // recursive case: the leaves of the two parts, added up
}
```

We don't know every line yet. But we know it takes one size, returns a count, and calls itself on smaller sizes.

### Questions about the input

- Can `n` be 1? **Yes.** The answer is 1.
- Can `n` be 0? **No**, the input starts at 1. But 0 appears **inside** the tree (`2` splits into `1` and `0`).
- How big is `n`? **Up to `10^8`.**
- How many tests? **Up to 5**, and the sum of all `n` is at most `10^8`.

### Questions about the tree

- Does every branch end? **Yes.** For `n ≥ 2`, both `n / 2` and `n / 3` are smaller than `n`, so the sizes keep falling until they reach 0 or 1.
- How deep is the tree? The deepest branch keeps halving: about `log2 n` levels. For `10^8` that is 27 levels below the top, so at most 28 frames on the stack. **Safe** in every language.
- How big is the answer? We will estimate it below; for `10^8` it is 1693233, which fits in an `int`.

> **Note:** The depth and the size of a tree are two different questions. A tree can be shallow (28 levels) and still have millions of nodes. The depth decides the stack; the size decides the time.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1   ->  1 is a leaf                       ->  1
```

**Why this example?** It is the base case and the trap at the same time. The starting group itself is a leaf, so the answer is 1, not 0 and not 2.

```text
n = 6   ->  6 -> 3, 2
            3 -> 1, 1
            2 -> 1, 0       leaves: 1, 1, 1, 0  ->  4
```

**Why this example?** Both kinds of leaves appear: three groups of 1 and one group of 0. If you forget that 0 is a leaf you get 3; if you let 1 split you get more than 4.

```text
n = 10  ->  10 -> 5, 3
            5 -> 2, 1
            2 -> 1, 0
            3 -> 1, 1       leaves: 1, 0, 1, 1, 1  ->  5
```

**Why this example?** The tree is **lopsided**: the left side (halves) goes one level deeper than the right side (thirds). Leaves sit at different depths, so we cannot count them by a simple formula like "2 to the power of the depth".

We will use the first sample (`1` and `6`) for the hand run: it shows the base case alone, then a small tree with both kinds of leaves.

Some observations:

- The leaves of a group are exactly **the leaves under its first part plus the leaves under its second part**. No leaf belongs to both parts, and no leaf is missed.
- A group that cannot split contributes exactly one leaf: itself.
- Different branches can reach **the same size**. In the tree of 6, the size 1 appears three times. We will come back to this in the follow-ups.

### Brute force

The most direct idea is to **walk the tree** without recursion. Keep a queue of group sizes that are still waiting. Start with `n`. Take a size out; if it is 0 or 1, count one leaf; otherwise put its two parts in.

```python
queue = deque([n])
leaves = 0
while queue:
    g = queue.popleft()
    if g <= 1:
        leaves += 1
    else:
        queue.append(g // 2)
        queue.append(g // 3)
```

It is correct: every group of the tree passes through the queue once. But the queue holds a whole level of the tree at once. For `n = 10^8` the widest level of the tree has 863820 groups, so the queue needs close to a million entries. It is also more code than the idea needs.

Another idea people try is a **table**: `leaves[m]` for every `m` from 0 to `n`, filled from small to big. That is correct too, but for `n = 10^8` the table has `10^8` entries, about 400 MB of `int`s, far beyond the memory limit. And most of those entries are never used by the tree. Keep this idea in your pocket; a smarter version of it comes back in the follow-ups.

### Optimal

Let's use the **leap of faith**. Suppose `countLeaves(m)` already returns the number of leaves under a group of `m`, for every `m` smaller than `n`. Then for `n`:

- **Base case:** `n <= 1`. The group cannot split. Return `1`.
- **Recursive case:** the group splits into `n / 2` and `n / 3`. Return `countLeaves(n / 2) + countLeaves(n / 3)`.

```python
def count_leaves(n):
    if n <= 1:
        return 1
    return count_leaves(n // 2) + count_leaves(n // 3)
```

Why is this correct? Let's argue it the way a proof by induction does. For the sizes 0 and 1 the function returns 1, and the tree of such a group is a single leaf: correct. Now take any `n ≥ 2` and assume the function is correct for every smaller size. The tree of `n` is the top node with the tree of `n / 2` hanging on the left and the tree of `n / 3` on the right. The top node is not a leaf, so the leaves of the tree of `n` are the leaves of the left tree together with the leaves of the right tree. By our assumption the two calls count those correctly, so their sum is correct. That covers every `n`.

We did not follow the calls down. We only checked two things: the base case is right (a group of 0 or 1 is one leaf), and the combine step is right if the smaller calls are right (leaves of the whole = leaves of the left part + leaves of the right part). Both parts are smaller than `n`, so the calls must end.

#### The recursion tree for n = 10

Let's draw every call. Each node is one call of `countLeaves`; the number next to it is what it returns.

```text
                    10 (5)
                 /         \
             5 (3)          3 (2)
            /     \        /     \
        2 (2)    1 (1)  1 (1)   1 (1)
       /     \
   1 (1)    0 (1)
```

Read the returns from the bottom up: `0` and `1` give 1 each, so `2` gives 2. `5` gives 2 + 1 = 3. `3` gives 1 + 1 = 2. `10` gives 3 + 2 = 5.

#### The stack frames for n = 6, step by step

Here is the run of the sample `6` as the call stack sees it. The indentation is the depth.

```text
countLeaves(6)  calls countLeaves(3)
  countLeaves(3)  calls countLeaves(1)
    countLeaves(1)  leaf, returns 1
  countLeaves(3)  half = 1, calls countLeaves(1)
    countLeaves(1)  leaf, returns 1
  countLeaves(3)  third = 1, returns 1 + 1 = 2
countLeaves(6)  half = 2, calls countLeaves(2)
  countLeaves(2)  calls countLeaves(1)
    countLeaves(1)  leaf, returns 1
  countLeaves(2)  half = 1, calls countLeaves(0)
    countLeaves(0)  leaf, returns 1
  countLeaves(2)  third = 1, returns 1 + 1 = 2
countLeaves(6)  third = 2, returns 2 + 2 = 4
```

At most 3 frames are on the stack at once (`6`, `3`, `1`), even though 7 calls happen in total.

#### Calls versus leaves

How many calls does the program make? Every node of the tree is one call. The nodes are of two kinds:

- **leaves**: `L` of them, the answer;
- **inner groups**: the ones that split. Call their number `I`.

Every inner group has **exactly 2 children**, and every node except the top one is the child of exactly one inner group. So the number of children is `2 · I`, and it is also "all nodes minus the top": `L + I − 1`. From `2 · I = L + I − 1` we get `I = L − 1`, so

```text
calls = L + I = 2 · L - 1
```

Check with `n = 6`: 4 leaves, 3 inner groups (`6`, `3`, `2`), 7 calls = 2 · 4 − 1. With `n = 10`: 5 leaves, 4 inner groups, 9 calls. This is a useful fact for any recursion with exactly two calls per inner node: **count the leaves, and you know the calls**.

> **Note:** time = (number of calls) × (work per call). Here each call does one comparison and one addition, so the time is about `2 · L` small steps. To know the time, we need to know how big `L` is.

#### How big is the tree?

Let's estimate `L`, the number of leaves, for big `n`.

- **An upper bound.** The left branch halves: after about `log2 n` levels it reaches 1. If **every** branch went that deep and every level were full, the tree would have about `2^(log2 n) = n` leaves. The thirds branches are shorter, so `L` is less than about `n`.
- **A lower bound.** The right branch divides by 3: it reaches 1 after about `log3 n` levels. Every branch is at least that deep, so the first `log3 n` levels are full, which gives at least `2^(log3 n) = n^0.63` leaves.
- **The truth is in between.** Guess `L(n) ≈ c · n^p`. The rule `L(n) = L(n / 2) + L(n / 3)` becomes `c · n^p = c · (n/2)^p + c · (n/3)^p`, so `1 = (1/2)^p + (1/3)^p`. Try `p = 1`: 1/2 + 1/3 = 0.83, too small. Try `p = 0.5`: 0.71 + 0.58 = 1.29, too big. Halving the gap a few times gives `p ≈ 0.79`.

So the tree has roughly `n^0.79` leaves. Why does a guess like this work? Because the rule looks the same at every scale: a big group splits into two groups that are a half and a third of it, and those split the same way. When a count obeys "the whole is the sum of two scaled copies", a power of `n` is the natural shape to try, and the equation tells us which power.

Let's check the guess on one small value by hand. For `n = 100` the estimate `100^0.79` is about 38, and the real count is 33. The guess is close, a little high, because rounding down makes every part slightly smaller than an exact half or third. That is good enough to decide whether the program is fast or slow, which is all an estimate is for.

Here are the real numbers:

```text
n            leaves L     calls 2L - 1
10           5            9
100          33           65
1000         200          399
10^4         1137         2273
10^5         7588         15175
10^6         46889        93777
10^7         270854       541707
10^8         1693233      3386465
```

For `10^8` the program makes 3.4 million calls, not `10^8`. With the sum of `n` at most `10^8`, the worst input is five starts of `2 · 10^7`, about 2.3 million leaves and 4.7 million calls in total. That is well inside the limit, even in Python. **Lesson: estimate the size of the tree before you decide a recursion is too slow.**

#### Wrong turns worth seeing

The first wrong turn is the base case. Many people write "stop at 0":

```python
def count_leaves(n):
    if n == 0:
        return 1
    return count_leaves(n // 2) + count_leaves(n // 3)
```

It still ends, because 1 splits into `0` and `0`. But now every group of 1 counts as **two** leaves. For `n = 1` it prints 2, and for `n = 6` it prints 7 instead of 4. **Lesson: the base case must be exactly the groups the statement says cannot split; read "0 or 1" as two cases and check both.**

The second wrong turn is counting the groups instead of the leaves:

```python
    return 1 + count_leaves(n // 2) + count_leaves(n // 3)
```

That `1 +` counts the group itself at every split. The result is the number of calls, `2 · L − 1`: 7 for `n = 6`. It is a correct answer to a different question.

The third is a copy-paste: writing `n / 2` for both children. The tree becomes a full halving tree, and `n = 4` prints 4 instead of 3. It is also much slower for big `n`, because a full halving tree has about `n` leaves.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case cover **both** 0 and 1, with `n <= 1`? Yes.
- Does the base case return **1**, not 0? Yes: a group that stops is one leaf.
- Are the divisions **integer divisions**? Yes: `//` in Python, `/` on `int` in C++, Java and C, and `Math.floor` in JavaScript.
- Is the second call `n / 3`, not a second `n / 2`? Yes.
- Do we add only the two results, with no `1 +`? Yes.
- Is the answer type big enough? At most 1693233: an `int` is fine.
- Is the depth safe? At most 28 frames.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. The frames show the base cases returning 1, and each split adding the two answers of its parts on the way back up.

[[visual:leaves-dry-run]]

### What is the time complexity?

One call per node of the tree, `2 · L − 1` calls, and `O(1)` work in each. With `L ≈ n^0.79`, the time complexity is about `O(n^0.79)` per start, 3.4 million calls for `n = 10^8`.

### What is the space complexity?

Only the call stack: one frame per level of the deepest branch, about `log2 n + 1` frames, at most 28. So `O(log n)`, much less than the brute force queue.

### Interesting observations

- The **depth** follows the fastest-shrinking path backwards: the halving branch is the longest, so the depth is `log2 n`, while the shortest branch is `log3 n`.
- **Calls = 2 · leaves − 1** holds for any tree where every inner node has exactly two children. Remember it; it turns "how many calls?" into "how many leaves?".
- The sizes in the tree are always of the form `n / (2^a · 3^b)`, rounded down, because `floor(floor(n / 2) / 3) = floor(n / 6)`. For `10^8` there are only **192 different sizes** in a tree of 3.4 million nodes. The same small sizes are counted again and again.
- The leaves are not spread evenly: groups of 1 are more common than groups of 0. For `n = 10^6` there are 33517 leaves of size 1 and 13372 of size 0.

### Common mistakes

- Making only 0 a leaf, so a group of 1 splits into `0` and `0`.
- Returning 0 in the base case, which makes every answer 0.
- Adding `1 +` at each split and counting calls instead of leaves.
- Using `n / 2` for both children.
- In JavaScript, forgetting `Math.floor`. Then `n / 2` is a fraction like `2.5`, the sizes never land on the right whole numbers, and the tree has a different shape, so the count is wrong.

### Edge cases our tests check

`n = 1` (the start is a leaf), `n = 2` and `n = 3` (the first splits), five starts of 1, powers of 2, 3 and 6, odd sizes where both splits round down, the largest `n = 10^8`, and five starts of `2 · 10^7` with the sum exactly `10^8`.

### Interview follow-ups

- "Make it fast for `n = 10^18`." Remember the answer for each size you have already solved, in a map from size to leaves. Since only a few hundred different sizes appear, the work drops from millions of calls to a few hundred. You will study this idea, memoization, properly in the next stage; here it is enough to see **why** it works: the tree repeats itself.
- "Count the inner groups." That is `L − 1`.
- "Count the leaves of size 0 only." Return 1 for `n == 0` and 0 for `n == 1` in the base case; the combine step stays the same.

**Reflection links a new idea to an old one: in the earlier chapters one call made one more call, and the work was the length of a path; here one call makes two calls, the work is the size of a tree, and the formula calls = 2 · leaves − 1 tells us that size from the answer itself.**
