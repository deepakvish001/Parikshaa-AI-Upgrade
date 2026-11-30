## Problem

**`walk(n)` calls `walk(n - 1)` and then `walk(n - 2)` when `n ≥ 2`; `walk(0)` and `walk(1)` make no calls. Number the calls in the order they start. For each `n` and `k`, print the argument of call number `k`, without making the calls.**

```text
Input    Output
3        4
4 1      2
4 7      0
4 5
```

The calls of `walk(4)` start in the order `4 3 2 1 0 1 2 1 0`. Call 1 is `walk(4)`, call 7 is `walk(2)`, call 5 is `walk(0)`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is "how big can `k` be?" The answer tells you at once that the calls can never really be made.

Let's break the statement into its **key parts**:

- There is a **fixed** recursive function, `walk`. We do not write it; we study its **call tree**.
- `walk(n)` calls the **left** child `walk(n - 1)` first, and the **right** child `walk(n - 2)` only after the left one has completely finished.
- The calls are numbered **in the order they start**. A call gets its number the moment it begins, before any of its children. (This order has a name: **preorder**.)
- Numbering starts at **1**, with the root `walk(n)`.
- We print the **argument** of call `k`, a number from 0 to `n`, not the number of anything.
- `k` can be as big as the whole tree: about `8.4 · 10^17` for `n = 85`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int kthCall(int n, long long k) {
    // k == 1: the root itself
    // otherwise: is call k in the left child or the right child?
}
```

We don't know every line yet. But we know it takes a tree (named by `n`) and a position `k`, and returns an argument. And because each child of `walk(n)` is again a tree of the same kind, it smells like recursion.

### Questions about the input

- Can `n` be 0 or 1? **Yes.** Then the tree is a single call and `k` must be 1.
- How big is `n`? **Up to 85.**
- How big is `k`? **Up to `size(n)`**, the number of calls in the tree, and `size(85) = 840392281454979345`.
- Is `k` always valid? **Yes**: `1 ≤ k ≤ size(n)`.
- How many questions? **Up to 10^4.**

### Questions about the numbers

- Does `size(85)` fit in 64 bits? **Yes.** It is below `2^63 ≈ 9.22 · 10^18`.
- Does it fit in 32 bits? **No.** `size(44) = 2269806339` already passes `2147483647`.
- What is the biggest answer? **85**, for `k = 1` in `walk(85)`.

### Questions about the output

- Is there always an answer? **Yes**: every valid `k` is some call of the tree.
- What can the answer be? **A number from 0 to `n`.** Most of the time it is 0 or 1, because more than half of all calls are leaves.
- One answer per question? **Yes**, one line each.

> **Note:** Always check the biggest value before you pick a type. Here we can check it exactly: the sizes follow `size(m) = 1 + size(m - 1) + size(m - 2)`, and one can show `size(m) = 2 · fib(m + 1) - 1`, where `fib(1) = fib(2) = 1`. With `fib(86) = 420196140727489673`, `size(85) = 2 · 420196140727489673 - 1 = 840392281454979345`. That fits in a `long long`, with room to spare.

A note for JavaScript: a normal `Number` is exact only up to `2^53 ≈ 9 · 10^15`, and our `k` goes far past that. So the JavaScript reference reads `k` as a `BigInt`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's draw the call tree of `walk(4)` with the number of each call in brackets. Children are drawn under their parent, left child first.

```text
[1] walk(4)
├── [2] walk(3)
│   ├── [3] walk(2)
│   │   ├── [4] walk(1)
│   │   └── [5] walk(0)
│   └── [6] walk(1)
└── [7] walk(2)
    ├── [8] walk(1)
    └── [9] walk(0)
```

Read the numbers from top to bottom: that is exactly the order in which the calls start. `walk(4)` starts first. Before it can call `walk(2)`, the whole `walk(3)` must run, and `walk(3)` runs its own children first. So calls 2 to 6 all belong to `walk(3)`, and calls 7 to 9 to `walk(2)`.

Now let's look at three questions about this tree.

```text
n = 4, k = 1   ->  4
```

**Why this example?** It is the simplest case: call 1 is always the root itself. It gives us the first base case.

```text
n = 4, k = 7   ->  2
```

**Why this example?** Call 7 is the first call on the right side. To get there we must jump over the root (1 call) and the whole left subtree `walk(3)` (5 calls): 7 - 1 - 5 = 1, so it is call 1 of the right subtree, `walk(2)`.

```text
n = 4, k = 5   ->  0
```

**Why this example?** It is deep inside the tree, three levels down, and the path to it goes left, left, then right. It makes us apply the same rule again and again. We will use it for the hand run.

Some observations, the most important part:

- **Observation 1:** the calls of one subtree get **consecutive numbers**. Once `walk(3)` starts at number 2, no other call can start until `walk(3)` has finished, so its 5 calls are numbers 2, 3, 4, 5, 6 with no gap.
- **Observation 2:** so the numbers of `walk(n)` split into three blocks: the root (1 number), then the block of `walk(n - 1)` (`size(n - 1)` numbers), then the block of `walk(n - 2)` (`size(n - 2)` numbers).
- **Observation 3:** inside a block, the order is again the order of a smaller tree of the same kind. Call 7 of `walk(4)` is call 1 of the right `walk(2)`; call 5 of `walk(4)` is call 4 of `walk(3)`.
- **Observation 4:** the tree of `walk(n)` looks the same wherever it appears. The right `walk(2)` of `walk(4)` has the same shape and numbering as a `walk(2)` on its own. So the size of a subtree depends only on its argument.

> **Note:** These four observations came from one small drawing. A tree of 9 calls is small enough to number by hand and big enough to show the pattern. When a problem is about a structure too big to see, draw the smallest version that still has every feature, and write the numbers on it. Learning research agrees: drawing and writing things out by hand helps you remember them far better than reading them.

Let's write down the sizes. `size(0) = size(1) = 1`; for bigger `m`, the root plus both children:

```text
m        0  1  2  3  4   5   6   7   8   9   10    20      44                   85
size(m)  1  1  3  5  9  15  25  41  67  109  177  21891  2269806339  840392281454979345
```

The sizes grow by a factor of about 1.62 per step (the golden ratio, because the rule looks like the Fibonacci rule). That is why the tree of `walk(85)` is so big, and why the descent below needs 64-bit numbers.

### Brute force

The most direct idea is to make the calls and write down each argument as its call starts:

```python
order = []

def walk(m):
    order.append(m)
    if m >= 2:
        walk(m - 1)
        walk(m - 2)

walk(n)
answer = order[k - 1]
```

The list `order` is the preorder, and entry `k - 1` (the list starts at 0) is the answer. For `walk(4)` it builds `[4, 3, 2, 1, 0, 1, 2, 1, 0]`.

It is correct, but it costs `size(n)` calls and `size(n)` memory. For `n = 20` that is 21891, fine. For `n = 85` it is about `8.4 · 10^17` calls. Even at a billion calls per second, that would take more than 26 years.

A smarter-looking brute force does not store the list: it counts the calls as they start and stops at call `k`. It saves memory, but if `k` is near the end of `walk(85)`, it still makes almost all `8.4 · 10^17` calls. **Lesson: making the calls is the problem. We must find call `k` while making almost none of them.**

### Optimal

Observation 2 already tells us which block holds call `k`, using only the sizes. Let's turn that into a recursion with the **leap of faith**: assume `kthCall(m, j)` already answers "the argument of call `j` of `walk(m)`" for every smaller tree, and only decide which smaller tree to ask.

- **Base case:** `k == 1`. Call 1 is the root: return `n`.
- **Skip the root.** Now `k - 1` calls of the tree come before call `k` inside the two children.
- **Left case:** if `k - 1 ≤ size(n - 1)`, call `k` is inside the left block. It is call number `k - 1` of `walk(n - 1)`: return `kthCall(n - 1, k - 1)`.
- **Right case:** otherwise, it is past the whole left block. Skip those `size(n - 1)` calls too: it is call number `k - 1 - size(n - 1)` of `walk(n - 2)`. Return `kthCall(n - 2, k - 1 - size(n - 1))`.

```python
def kth_call(n, k):
    if k == 1:
        return n
    left = tree_size[n - 1]
    if k - 1 <= left:
        return kth_call(n - 1, k - 1)
    return kth_call(n - 2, k - 1 - left)
```

And before any question, the sizes, in a plain loop:

```python
tree_size = [1, 1]
for m in range(2, 86):
    tree_size.append(1 + tree_size[m - 1] + tree_size[m - 2])
```

This is not a new technique. It is just a table of how big each subtree is, computed once, from small `m` to big `m`, because each size uses the two before it.

> **Note:** Notice what the leap of faith looks like here. `walk` itself makes **two** calls and its tree is enormous. `kthCall` makes only **one** call: it never looks at the side that does not hold call `k`. So it walks a single path from the root down to the answer, and the path is at most 85 steps long.

#### Hand run on k = 5

Let's run `kthCall(4, 5)` by hand and list the frames, the way the stack really grows:

```text
kthCall(4, 5)   k - 1 = 4, size(3) = 5, 4 <= 5: go left with k = 4
kthCall(3, 4)   k - 1 = 3, size(2) = 3, 3 <= 3: go left with k = 3
kthCall(2, 3)   k - 1 = 2, size(1) = 1, 2 > 1: go right with k = 2 - 1 = 1
kthCall(0, 1)   k == 1: return 0
kthCall(2, 3)   returns 0
kthCall(3, 4)   returns 0
kthCall(4, 5)   returns 0
```

Check it against the tree: call 5 of `walk(4)` is `[5] walk(0)`. It is the right child of `[3] walk(2)`, which is the left child of `[2] walk(3)`, which is the left child of the root. Left, left, right: exactly the path the frames took.

Look at the middle line. At `kthCall(3, 4)`, `k - 1 = 3` equals `size(2) = 3`. Call 4 of `walk(3)` is the **last** call of its left subtree (`[5] walk(0)` is the 4th call of `walk(3)`, counting `walk(3)` itself as the 1st). With `≤` we correctly go left. This equality case is where most wrong solutions break.

#### Hand run on a bigger tree

Let's do the second sample, `kthCall(10, 111)`:

```text
kthCall(10, 111)   k - 1 = 110, size(9) = 109, 110 > 109: go right with k = 110 - 109 = 1
kthCall(8, 1)      k == 1: return 8
```

Two frames for a tree of 177 calls. And `kthCall(10, 110)`, one call earlier:

```text
kthCall(10, 110)   k - 1 = 109, size(9) = 109, 109 <= 109: go left with k = 109
kthCall(9, 109)    k - 1 = 108, size(8) = 67, 108 > 67: go right with k = 108 - 67 = 41
kthCall(7, 41)     k - 1 = 40, size(6) = 25, 40 > 25: go right with k = 40 - 25 = 15
kthCall(5, 15)     k - 1 = 14, size(4) = 9, 14 > 9: go right with k = 14 - 9 = 5
kthCall(3, 5)      k - 1 = 4, size(2) = 3, 4 > 3: go right with k = 4 - 3 = 1
kthCall(1, 1)      k == 1: return 1
```

The last call of a subtree is always found by going right, right, right, down to a leaf. Here `walk(9)` ends with `walk(9) → walk(7) → walk(5) → walk(3) → walk(1)`. Notice that every time we go right, `k` here equals exactly the size of the tree we arrive in: 41 = `size(7)`, 15 = `size(5)`, 5 = `size(3)`. "The last call" stays "the last call" all the way down.

#### The teacher's big question

Now we can answer Meera ma'am: call number 600000000000000000 of `walk(85)`. The first steps of the descent are:

```text
kthCall(85, 600000000000000000)  k - 1 > size(84) = 519390993822245169: go right with k = 80609006177754830
kthCall(83, 80609006177754830)   k - 1 <= size(82) = 198389706189510993: go left with k = 80609006177754829
kthCall(82, 80609006177754829)   k - 1 <= size(81) = 122611581443223181: go left with k = 80609006177754828
kthCall(81, 80609006177754828)   k - 1 > size(80) = 75778124746287811: go right with k = 4830881431467016
...
```

Every step either moves into the left block (`k` drops by 1) or jumps over a whole left block (`k` drops by a huge amount). After 61 steps the descent reaches a `walk(0)`, so the answer is 0. Nobody drew a single branch of that tree.

#### Why it is correct: a proof sketch

We prove by induction on `n` that `kthCall(n, k)` returns the argument of call `k` of `walk(n)`, for every `1 ≤ k ≤ size(n)`.

- **Small trees:** for `n = 0` or `n = 1`, the only valid `k` is 1, and the base case returns `n`. Correct.
- **Bigger trees:** take `n ≥ 2` and assume the claim for every smaller argument. By Observations 1 and 2, the numbers `1, 2, ..., size(n)` of `walk(n)` are: 1 for the root, then `2, ..., 1 + size(n - 1)` for the calls of `walk(n - 1)` in their own order, then the rest for `walk(n - 2)` in their own order.
  - If `k = 1`, the answer is the root's argument `n`. That is the base case.
  - If `2 ≤ k ≤ 1 + size(n - 1)`, call `k` is the `(k - 1)`-th call of `walk(n - 1)`, and `1 ≤ k - 1 ≤ size(n - 1)` is a valid position there. By the assumption, `kthCall(n - 1, k - 1)` returns its argument.
  - Otherwise `k - 1 - size(n - 1)` is between 1 and `size(n - 2)`, because `k ≤ size(n) = 1 + size(n - 1) + size(n - 2)`. Call `k` is that call of `walk(n - 2)`, and the assumption covers it.

Each case either answers directly or asks a smaller tree a valid question, so the recursion also always ends.

> **Note:** The proof is the leap of faith written out carefully. We never followed the recursion down. We only checked that each call asks a **valid** question about a **smaller** tree, and that it combines the answer correctly, here by passing it straight up.

#### How deep does it go, and how fast is it?

Each step goes from `n` to `n - 1` or `n - 2`, so a question takes at most `n` steps: at most 86 frames on the stack for `n = 85`. That is tiny. Unlike the deep recursions of this chapter, no language needs a bigger stack here, and no Java thread trick is needed.

Each step does `O(1)` work: one comparison and one or two subtractions. So a question costs `O(n)`, at most 85 steps, and 10^4 questions cost under a million steps. The sizes cost 85 additions once. Compare that with the `8.4 · 10^17` calls of the brute force.

This is the rule time = (number of calls) × (work per call) again, from the other side. In a counting recursion like the gully-cricket one, every call of the tree is really made, so the time is the size of the tree. Here the tree is only a picture we reason about; the calls we really make form one path, so the time is the length of that path.

#### The same idea as a loop

Each frame of `kthCall` only passes its child's answer straight back up. Nothing is done after the recursive call returns. Such a recursion can always be written as a loop that just updates the arguments:

```python
def kth_call_loop(n, k):
    while k != 1:
        left = tree_size[n - 1]
        if k - 1 <= left:
            n, k = n - 1, k - 1
        else:
            n, k = n - 2, k - 1 - left
    return n
```

Both versions do the same steps in the same order. We keep the recursive one as the reference because it shows the leap of faith clearly, and at depth 86 it is perfectly safe. But remember this rewrite: when a path can be `10^5` or `10^6` steps long, the loop is the version that never runs out of stack.

#### Wrong turns worth seeing

**Wrong turn 1: forgetting the root.** It is easy to think "the left subtree has `size(n - 1)` calls, so if `k ≤ size(n - 1)` go left with `k`". But call 1 is the root, so the left subtree's calls are numbers 2 to `1 + size(n - 1)`. With `k` instead of `k - 1`, every step is off by one. For `walk(2)` and `k = 2`, it compares 2 with `size(1) = 1`, goes right, and answers 0 instead of 1. **Lesson: when you split a numbering into blocks, write the first and last number of each block before you write the comparisons.**

**Wrong turn 2: `≥` instead of `>` at the split.** Writing "go right if `k - 1 ≥ size(n - 1)`" sends the equality case to the right. But `k - 1 == size(n - 1)` is the **last** call of the left subtree. We saw this case in the hand run on `kthCall(3, 4)`: with `≥`, it would land in `walk(1)` with `k = 0`, a position that does not exist, and then return a wrong leaf. **Lesson: test the exact boundary between two cases: the last element of one block and the first of the next.**

**Wrong turn 3: sizes in `int`.** In Java and C++, `int` stops at `2147483647`. The loop happily computes `size(44) = 2269806339` and stores a wrapped, negative number. From there on, every comparison with the sizes is meaningless, and for `n ≥ 45` the descent takes wrong turns. The small samples pass, so this mistake hides until the big tests. **Lesson: the type of a value is decided by its largest possible value, which we computed before writing any code.**

**Wrong turn 4: making the calls after all.** Counting the calls one by one to call `k` is correct and passes every small test. On `walk(85)` with a large `k` it never finishes. **Lesson: the size of the tree is the cost of walking it. When the tree is huge, use the sizes to skip whole subtrees.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the sizes computed **once**, before the questions, in 64-bit integers? Yes.
- Does the base case `k == 1` come **first** and return `n`? Yes. It also covers `n = 0` and `n = 1`, where `k` is always 1, so we never read `size(-1)`.
- Is the left test `k - 1 <= size(n - 1)`, with `≤`? Yes.
- Does the right case subtract both the root and the left block, `k - 1 - size(n - 1)`? Yes.
- Is `k` read as a 64-bit number (`long long`, `long`, Python `int`, JavaScript `BigInt`)? Yes.

The Python, C++ and Java references store the child's answer in a variable `res` before returning it, so the dry run below can show what each frame got back.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample. Each frame decides left or right using one size, and the answer is passed straight back up. Watch `k` shrink as the frames go down.

[[visual:kth-call-dry-run]]

### What is the time complexity?

Building the sizes takes 85 steps, once. Each question goes down one path of the tree, at most `n ≤ 85` steps, each `O(1)`. So the time complexity is `O(n)` per question and `O(t · n)` in total, under a million steps for `t = 10^4`.

### What is the space complexity?

The sizes take 86 numbers. The recursion keeps one frame per step of the path, at most 86 frames: `O(n)`. Written as a `while` loop that updates `n` and `k`, it would need `O(1)` extra space, because each frame only passes its child's answer back up unchanged.

### Interesting observations

- The tree of `walk(85)` has `8.4 · 10^17` calls, but finding any one of them takes at most 85 steps. Knowing the **size** of a subtree lets us skip it without visiting it.
- `walk` makes two calls per call; `kthCall` makes one. The same tree, but one search walks all of it and the other walks a single path.
- The subtree sizes follow the Fibonacci rule plus one, so they grow like `1.62^n`. A two-branch recursion on `n - 1` and `n - 2` is always exponential, and that is why the descent, not the walk, is the right tool.
- The sizes are computed from small `m` to big `m` in a table. It is our first taste of filling a table so that each value uses earlier ones; the next stage builds a whole technique on that idea.
- `walk(n)` has `fib(n + 1)` leaves and `fib(n + 1) - 1` inner calls, so a little more than half of all calls are leaves. That is why a random `k` almost always gives 0 or 1, and why our tests also pick calls deep inside the tree on purpose.

### Common mistakes

- Comparing `k` instead of `k - 1` with the left size: forgetting that the root has number 1.
- `≥` instead of `>` for the right side: the last call of the left subtree is sent right.
- `int` sizes or `int` `k`: wrong from `n = 44` on.
- Making the calls and counting: correct, but hopeless for big `k`.
- In JavaScript, `Number(k)` for an 18-digit `k`: it is rounded, and the answer can be wrong.
- Checking `size(n - 1)` before the base case: for `n = 0` that reads `size(-1)`, which is out of the array in C++ and Java, and silently the last element in Python.

### Edge cases our tests check

`n = 0` and `n = 1`; every call of `walk(3)` and `walk(4)` in order; the root, the last call, the last call of the left subtree and the first call of the right one, for small `n` and for `n = 85`; trees of both parities (the last call is `walk(0)` for even `n` and `walk(1)` for odd `n`); `n` from 45 up, where 32-bit sizes break; 10^4 questions of random, deep and boundary positions.

### Interview follow-ups

- "Given `n` and a path such as left, left, right, what is the number of that call?" Go down the path and add up: going left adds 1 (the parent), going right adds `1 + size(n - 1)`. It is the same descent, read backwards.
- "Number the calls in the order they **finish** instead." Then a call gets its number after both children. The blocks become: left block, right block, then the root. The same descent works with the root moved to the end.
- "How deep is call `k`?" Count the steps of the descent.
- "Among the first `k` calls, how many are `walk(0)`?" Make a second table, `zeros(m)`, the number of `walk(0)` calls inside `walk(m)`, with the same kind of loop. Then go down as before, and every time you jump over a whole left block, add `zeros(n - 1)` for it; at the end, add 1 if the call you land on is itself a `walk(0)`.
- "What if `walk(n)` called `walk(n - 1)`, `walk(n - 2)` and `walk(n - 3)`?" The sizes become `1 + size(n - 1) + size(n - 2) + size(n - 3)`, and the descent checks three blocks instead of two.
- "What if `n` could be up to `10^5`?" The sizes no longer fit in 64 bits, but `k` still does. Cap every size at `2 · 10^18`: any subtree bigger than that is bigger than any valid `k`, so the comparisons stay correct. The path is now `10^5` steps long, so write the descent as a `while` loop instead of a recursion, to avoid a deep stack.

**Reflection links a new idea to an old one: in the gully-cricket problem of this chapter we counted the calls of a tree by drawing it; here we use those counts, the subtree sizes, to find one call in a tree too big to draw. The leap of faith is the same: trust the smaller tree, and only decide where to look.**
