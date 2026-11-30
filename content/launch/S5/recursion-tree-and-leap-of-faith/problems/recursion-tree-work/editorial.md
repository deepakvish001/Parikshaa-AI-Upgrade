## Problem

**A job of size `n` costs `n^c` at its own level and splits into `a` jobs of size `floor(n / b)`; a job of size 0 costs nothing. For each question `a b c n`, print the total work of the whole tree modulo `1000000007`. Write it as a recursive function `treeCost(a, b, c, n)`.**

```text
Input          Output
3              13
2 2 1 5        49
1 10 2 7       4
3 2 0 3
```

The job of size 5 costs 5 and makes two jobs of size 2. Each of them costs 2 and makes two jobs of size 1. The four jobs of size 1 cost 1 each. So the total is `5 + 2 · 2 + 4 · 1 = 13`. The job of size 7 with `b = 10` has children of size 0, so only `7^2 = 49` counts. With `c = 0` every job costs 1, and the tree of size 3 has 4 jobs.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is: "how big can the tree get?" The answer decides everything else.

Let's break the statement into its **key parts**:

- Every question is a separate tree. We print one number per question.
- A job of size `n ≥ 1` costs **`n^c`** at its own level, and then it has **`a` children**.
- Every child has the **same size**: `floor(n / b)`, the size divided by `b` and rounded down.
- A job of size **0** costs 0 and has no children. This is where the tree stops.
- We print the total **modulo `1000000007`**. Call this number `p` from now on.
- `treeCost` must be **recursive**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long treeCost(long long a, long long b, int c, long long n) {
    // base case: n == 0, nothing to pay
    // recursive case: the work here, plus the work of the a children
}
```

We don't know every line yet. But we know it takes one job size, returns the cost of the whole tree below that job, and calls itself on a smaller size.

### Questions about the input

- Can `n` be 0? **No**, every question has `n ≥ 1`. But the children can be 0, and 0 is our base case.
- How big is `n`? **Up to 10^18.** It needs a 64-bit number.
- How big is `a`? **1 to 8.**
- How big is `b`? **2 to 10.** So the size always gets smaller: `floor(n / b) < n` for every `n ≥ 1`.
- What is `c`? **0, 1 or 2.** So a job costs 1, `n` or `n^2`.
- How many questions? **Up to 10^4.**

### Questions about the tree

- How many levels does the tree have? **At most 60 levels of real jobs**, for `b = 2`: `10^18` halves 60 times before it reaches 0. Then one more call sees size 0.
- How many jobs can it have? **Astronomically many.** With `a = 8` and `b = 2`, level 59 alone has `8^59` jobs. Even `a = 2` gives `2^59` jobs at the bottom.
- How big is the cost of the top job? **Up to `(10^18)^2 = 10^36`.** That is far beyond 64 bits, which stop near `9.2 · 10^18`.

> **Note:** Two different things are big here. The **tree** is big, so we cannot visit every job. The **numbers** are big, so we cannot multiply them carelessly. Keep the two problems apart in your head; each has its own fix.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 3, b = 2, c = 0, n = 3   ->  4
```

**Why this example?** It is the smallest tree with more than one job. With `c = 0` every job costs 1, so the answer just **counts the jobs**: one job of size 3 and three jobs of size 1. The jobs of size 0 are free.

```text
a = 2, b = 2, c = 1, n = 5   ->  13
```

**Why this example?** It has three levels of real jobs, and the children of every job look the same. We will use it for the hand run.

```text
a = 1, b = 10, c = 2, n = 7   ->  49
```

**Why this example?** Here `n < b`, so the only child has size 0. The answer is the cost of the top job alone, `7^2`. It shows that a job can have children and still add nothing below.

Let's draw the full tree of the second example, the one we will follow. Every box is one job, and its number is its size:

```text
level 0:                 5                    1 job  of size 5, cost 5
                  /             \
level 1:         2               2            2 jobs of size 2, cost 2 + 2 = 4
               /   \           /   \
level 2:      1     1         1     1         4 jobs of size 1, cost 4
             / \   / \       / \   / \
level 3:    0   0 0   0     0   0 0   0       8 jobs of size 0, cost 0
```

Total: `5 + 4 + 4 + 0 = 13`. Some observations:

- **All jobs on one level have the same size.** A child of a job of size `m` has size `floor(m / b)`, and every job on level 1 came from the same parent. So level `i` holds `a^i` jobs, all of size `floor(n / b^i)`.
- Two jobs of the same size build the same subtree. So **they cost the same.**
- The size shrinks by a factor of at least 2 per level, so the tree is **shallow**: about `log_b n` levels.
- But the tree is **wide**: it has about `a^(levels)` jobs.

### Brute force

The most direct idea is to do exactly what the story says: every job really calls each of its `a` children, one by one, and adds up what they return.

```python
def literal(a, b, c, n):
    if n == 0:
        return 0
    total = n ** c
    for _ in range(a):
        total += literal(a, b, c, n // b)
    return total
```

It is correct: it follows the rule word by word, and Python integers never overflow. Let's count its calls on the drawing above: 1 call for size 5, 2 for size 2, 4 for size 1 and 8 for size 0. That is `1 + 2 + 4 + 8 = 15` calls for a tree of 7 real jobs.

**The number of calls is the number of boxes in the recursion tree.** For `a = 2`, `b = 2` and `n = 10^18`, the tree has 60 levels of real jobs, so the bottom level alone has `2^59` boxes, about `5.8 · 10^17`. A computer does around `10^8` simple steps per second. The brute force would need many years.

So the brute force is good for one thing: checking a fast solution on small trees. Our test data uses it only on small trees, at most about half a million jobs.

Let's think about which time we can afford. There are up to `10^4` questions. If one question costs `O(log n)`, about 60 steps, the whole input is about `6 · 10^5` steps. That is tiny. So the goal is: **never visit two equal jobs.**

### Optimal

Let's use the **leap of faith**. Suppose `treeCost(a, b, c, m)` already returns the right total for any smaller size `m`. We don't trace what happens inside it. We only ask: given the answers for the children, how do we build the answer for `n`?

- The job of size `n` pays its own work: `n^c`.
- It has `a` children, and **each of them has size `n / b`** (integer division rounds down). By our faith, each child's whole subtree costs `treeCost(n / b)`.
- The children are equal, so we don't need `a` calls. **One call, multiplied by `a`**, gives all of them.

So the recursion is:

```text
treeCost(0) = 0
treeCost(n) = n^c + a · treeCost(n / b)        for n ≥ 1
```

- **Base case:** `n == 0`. Return 0. Every chain of calls reaches it, because the size goes down at every call.
- **Recursive case:** one call on `n / b`, then combine.

Let's run it by hand on `a = 2, b = 2, c = 1, n = 5`, starting from the top call, and list the stack frames:

```text
treeCost(5)  here = 5, waits for treeCost(2)
  treeCost(2)  here = 2, waits for treeCost(1)
    treeCost(1)  here = 1, waits for treeCost(0)
      treeCost(0)  base case, returns 0
    treeCost(1)  returns 1 + 2 · 0 = 1
  treeCost(2)  returns 2 + 2 · 1 = 4
treeCost(5)  returns 5 + 2 · 4 = 13
```

Four calls instead of 15. Each frame does three things: it computes its own work, waits for **one** child, and returns `here + a · rest`. Notice that `treeCost(2)` returned 4, which is exactly the cost of the left subtree in the drawing, and also of the right one. The multiplication by `a = 2` accounts for both.

Here is the same idea seen level by level. Level `i` has `a^i` jobs of size `floor(n / b^i)`, so:

```text
total = n^c + a · (n/b)^c + a^2 · (n/b^2)^c + ... + a^(d-1) · (n/b^(d-1))^c
```

Our recursion computes exactly this sum, from the bottom level up, one level per call. This level view also tells us **where the work is**. Compare `a` with `b^c`:

- If `a < b^c`, every level costs less than the one above it. The **top job** does most of the work.
- If `a = b^c`, every level costs about the same. The total is about (cost of the top) × (number of levels).
- If `a > b^c`, every level costs more than the one above it. The **bottom levels** do most of the work.

People call this way of reasoning the master theorem. You don't need its formula here; you need its picture: **levels, jobs per level, work per job.** In our second example `a = 2` and `b^c = 2`, so every level costs the same, about `n`: 5, 4 and 4.

Now the two number traps. Both appear only when `n` is big, so the samples you try by hand will not show them.

**Trap 1: the square overflows.** Suppose we write `here = n * n % MOD` with a 64-bit `n`. For `n = 10^18`, `n * n` is `10^36`. A 64-bit number keeps only the last 64 bits, so the product wraps around before `% MOD` ever runs. Even an unsigned 64-bit number, which goes to about `1.8 · 10^19`, fails: for `n = 2^32 = 4294967296` the square is exactly `2^64`, and it wraps to 0. The fix is to reduce first: `r = n % MOD`, then `r * r % MOD`. Now `r < 1000000007`, so `r * r` is below `1.0000000140000000049 · 10^18`, which fits.

**Trap 2: reducing too early.** Now that we know "take the modulo early", we could be tempted to write `n %= MOD` at the top of the function and then call `treeCost(n / b)`. **But this is wrong!** The modulo is allowed on the **costs**, because we only add and multiply them. The **size** `n` is not a cost: we divide it and round down, and rounding down does not respect the modulo. Take `n = 1000000008 = p + 1` and `b = 2`. The real child has size `500000004`. After `n %= MOD`, `n` is 1, and the child gets size 0. The whole tree below disappears.

**Lesson: the modulo may touch only the numbers you add and multiply. A size that you divide, compare or use as a count must stay exact.**

A third wrong turn is about speed, not numbers. Someone who starts from the brute force may keep the loop `for _ in range(a): total += treeCost(n / b)` and only add the modulo. The answers are right, but each call still makes `a` calls, and the tree is as wide as before. On `a = 2` and `n = 10^18` it never finishes. **Lesson: when the children are equal, solve one and multiply. The leap of faith is about trusting one call, not about making all of them.**

Let's recap:

1. Equal children have equal costs, so one recursive call per level is enough.
2. The recursion is `treeCost(n) = n^c + a · treeCost(n / b)`, with `treeCost(0) = 0`.
3. Work modulo `p` on the costs: square `n % p`, and take `% p` after each multiplication.
4. Divide the true size `n`, never the reduced one.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case return **0** for size 0, and does every other size pay at least its own work? Yes.
- Is there **one** recursive call, multiplied by `a`? Yes.
- Is `n` a **64-bit** number? Yes, `long long` / `long`; JavaScript uses `BigInt`, because `10^18` is above `2^53`.
- Do we square `n % MOD` and not `n`? Yes. Is `a · rest` safe? `a ≤ 8` and `rest < 1000000007`, so it is below `9 · 10^9`, safe in 64 bits.
- Do we divide the original `n`? Yes: the recursive call uses `n / b`, and `n` is never reduced.
- Is the depth safe? At most 61 frames: no big-stack tricks are needed in any language.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

> **Note:** For `c = 0`, `here` is 1 for every job, so the program counts the jobs of the tree, about `8^60` of them in the biggest case, without visiting any of them. Counting a huge tree level by level is a pattern you will meet again.

## Testing / Reflection

Let's watch the code on the first sample, step by step. For each question the calls go down to size 0, and on the way back each frame adds its own work to `a` times the cost of one child.

[[visual:tree-work-dry-run]]

### What is the time complexity?

One call per level, and each call does `O(1)` work (at most two multiplications for `n^c`). The tree has at most 60 levels of real jobs, so a question takes at most 61 calls: `O(log_b n)`. The time complexity of the whole program is `O(t · log_b n)`, at most about `6 · 10^5` calls. The brute force, by contrast, takes one call per box of the tree, `O(a^d)` where `d` is the number of levels.

### What is the space complexity?

The deepest moment has one frame per level, so `O(log_b n)` stack, at most 61 frames. That is small for every language. The only memory that grows with the input is the output text.

### Interesting observations

- The recursion tree of the literal rule and the recursion tree of our code are different trees. Ours is a single chain: **it walks one path from the top to a leaf** and uses the fact that all the other paths look the same.
- The time complexity of a recursion is (number of calls) × (work per call). Here we changed the first factor from `a^d` to `d` without changing the answer.
- With `c = 0` the answer is the number of jobs; with `a = 1` the tree is a chain and the answer is a plain sum.
- The ratio `a / b^c` tells you which level carries the work. This is the idea behind the running time of divide and conquer algorithms like merge sort: `a = 2`, `b = 2`, and the merge work per level is `n`, so every level costs about `n`.

### Common mistakes

- Making `a` calls instead of one call times `a`: correct answers, but the time grows like the width of the tree.
- `n * n` before the modulo: it wraps around past `2^64` and gives a wrong but believable number.
- `n %= MOD` before dividing: the sizes of all levels below become wrong when `n > p`.
- `int` for `n`: the input `10^18` does not even fit.
- Forgetting the final `% MOD` after `here + a · rest`: values creep above `p`, and soon above 64 bits.

### Edge cases our tests check

Sizes smaller than `b` (one real job), sizes around powers of `b` (the tree gains a level at `b^k`), sizes at and just above `p`, squares that pass `2^63` and `2^64`, `c = 0` trees with `8^60` jobs, chains with `a = 1`, answers 0 and `p − 1`, and `10^4` questions with `n` up to `10^18`.

### Interview follow-ups

- "What if the children had different sizes, like `n / 2` and `n / 3`?" Then two calls are needed, and the tree really branches. Equal sizes come back, though: many calls repeat the same size, and remembering their answers in a map makes it fast again. You will learn that idea properly later.
- "Give a formula for `c = 0` and `a ≥ 2`." The tree has `d` levels, so the count is `1 + a + ... + a^(d-1) = (a^d − 1) / (a − 1)`. Modulo `p` you would need division, which is why the recursion is simpler.
- "Which level does the most work for `a = 8`, `b = 2`, `c = 2`?" Here `a = 8 > b^c = 4`, so the bottom levels win.

**Reflection links a new idea to an old one: the leap of faith says "trust the smaller call"; the recursion tree says "count what the calls cost". Together they turn a tree with `2^60` leaves into a chain of 61 calls.**
