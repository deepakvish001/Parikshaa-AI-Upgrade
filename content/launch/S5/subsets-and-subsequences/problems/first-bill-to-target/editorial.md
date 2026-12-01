## Problem

**Harish pays a bill of exactly `k` rupees with whole cash packets from a row of `n`. For each packet he first tries to give it, and only if that cannot work, he keeps it. Print the indices of the first way he finds, or `-1`. Write it as a recursive function `findFirst(a, i, sum, k, cur)` that returns `true` or `false`.**

```text
Input        Output
2            1 2
3 5          -1
4 1 3
2 4
1 2
```

For `4 1 3` and `k = 5`, packets 1 and 2 give `4 + 1 = 5`. For `1 2` and `k = 4`, nothing works.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the two questions that matter most are "which answer do you want when there are many?" and "what do I print when there is none?"

Let's break the statement into its **key parts**:

- Each packet is **given or kept**: two choices per packet, so `2^n` choices in all.
- The packets given must add up to **exactly** `k`, not "at most".
- There can be **many** right sets. We want only the **first** one in Harish's order.
- Harish's order: **give packet `i` before keeping it**, packet 1 first, then packet 2, and so on.
- We print **1-based indices**, in increasing order, or `-1`.
- The function **returns a bool**, and the list `cur` holds the answer when it returns `true`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
bool findFirst(const vector<int>& a, int i, int sum, int k, vector<int>& cur) {
    // base case: i == n, every packet is decided
    // try "give packet i" first; if it works, stop at once
    // else undo, and try "keep packet i"
}
```

We don't know every line yet. But we know what it promises: "**can the packets from `i` on finish the bill, if we have already given `sum` rupees?**" And when the answer is yes, `cur` holds the indices.

### Questions about the input

- Can `n` be 1? **Yes.** Then the answer is `1` or `-1`.
- Can two packets hold the same amount? **Yes.** They are still different packets with different indices.
- Can `k` be 0? **No**, `k ≥ 1`. So the empty choice never works.
- Do the sums fit in an `int`? **Yes**: at most `20 · 10^6 = 2 · 10^7`.

### Questions about the output

- Many right sets? **Print only the first** in Harish's order.
- No right set? **Print `-1`.**
- In which order do we print the indices? **Increasing.** Our search adds them in that order on its own.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. For each one, think: which sets work, and which one does Harish meet first?

```text
a = 4 1 3, k = 5   ->  sets that work: {1, 2}         ->  1 2
```

**Why this example?** It is the smallest case where the first try fails. Giving 4, 1 and 3 makes 8, too much. Harish must take back packet 3 and keep it. Then `4 + 1 = 5` works.

```text
a = 2 3 5 1, k = 5  ->  sets that work: {1, 2}, {3}   ->  1 2
```

**Why this example?** A single packet, packet 3, is exactly 5. It looks like the "simplest" answer. But Harish tries packet 1 first, and a way with packet 1 exists (`2 + 3`). So the answer is `1 2`, not `3`. The order rule decides, not the size of the set.

```text
a = 1 1 1 1 1 1, k = 3  ->  20 sets work  ->  1 2 3
```

**Why this example?** Equal packets. Every choice of 3 packets works. Harish gives packet 1, packet 2 and packet 3, and then keeps the rest. A search that does not stop at the first answer may print `4 5 6` instead.

Some observations:

- Harish's habit is exactly the **pick / not-pick tree** from the lesson, with the pick branch on the left. He walks the leaves from left to right.
- "The first way" is the **leftmost leaf** whose sum is `k`.
- An equal way to say it: take packet 1 if any right set has it; among those sets, take packet 2 if any still has it; and so on. This is why the first answer is unique.
- Once we find that leaf, **nothing else matters**. We should stop the whole search.

### Brute force

The most direct idea: list all `2^n` choices and check them in Harish's order. Write a choice as `n` bits, with packet 1 as the **leftmost** bit, 1 for "give" and 0 for "keep".

At every packet, Harish tries 1 before 0. So he meets the choices in **decreasing** order of this number: `11…1` first, `00…0` last. The brute force is one loop:

```python
for mask in range((1 << n) - 1, -1, -1):
    picked = [i for i in range(n) if mask >> (n - 1 - i) & 1]
    if sum(a[i] for i in picked) == k:
        print the indices of picked; stop
```

It is correct, and it is a good check for small `n`. But it always builds the full list of each choice, `O(2^n · n)` work, about `2 · 10^7` steps for `n = 20`. And it teaches us nothing about stopping inside a recursion. Let's do better.

### Optimal

We use the pick / not-pick recursion, and we make it **return a bool**. The bool means "a way was found below me". Here is the plan, in four parts.

- **Promise.** `findFirst(a, i, sum, k, cur)` returns `true` if packets `i … n − 1`, added to the `sum` already given, can reach exactly `k`. On `true`, `cur` holds the indices of the first such way.
- **Base case.** `i == n`: every packet is decided. Return `sum == k`.
- **Give first.** Push `i + 1` into `cur`. Call `findFirst(a, i + 1, sum + a[i], k, cur)`. If it returns `true`, **return `true` at once**, and do not pop: `cur` is the answer.
- **Undo, then keep.** If it returned `false`, pop `i + 1` from `cur`. Then return `findFirst(a, i + 1, sum, k, cur)`.

```python
def find_first(a, i, s, k, cur):
    if i == len(a):
        return s == k
    cur.append(i + 1)
    if find_first(a, i + 1, s + a[i], k, cur):
        return True
    cur.pop()
    return find_first(a, i + 1, s, k, cur)
```

Why does the early `return True` give the **first** way? The left branch is always tried fully before the right one. So the leaves are visited from left to right, and the first `true` comes from the leftmost leaf with sum `k`. Then every frame above it sees `true` from its call and returns at once. No frame ever goes on to its right branch.

Let's run it by hand on bill 1 of the first sample, `a = 4 1 3`, `k = 5`, from index 0. Here is the part of the tree it visits:

```text
f(0, sum 0)                       cur = []
├── give 4: f(1, sum 4)           cur = [1]
│   ├── give 1: f(2, sum 5)       cur = [1, 2]
│   │   ├── give 3: f(3, sum 8)   cur = [1, 2, 3]   leaf: 8 != 5, false
│   │   │   pop 3                 cur = [1, 2]
│   │   └── keep 3: f(3, sum 5)   cur = [1, 2]      leaf: 5 == 5, true
│   │   f(2) returns true
│   └── (keep 1 is never tried)
│   f(1) returns true, no pop
└── (keep 4 is never tried)
f(0) returns true: print 1 2
```

Now the stack frames, step by step:

1. `f(0, 0)` pushes 1 and calls `f(1, 4)`.
2. `f(1, 4)` pushes 2 and calls `f(2, 5)`.
3. `f(2, 5)` pushes 3 and calls `f(3, 8)`.
4. `f(3, 8)` is a leaf. `8 != 5`, it returns `false`.
5. Back in `f(2, 5)`: the give branch failed. Pop 3, so `cur = [1, 2]`. Call `f(3, 5)`.
6. `f(3, 5)` is a leaf. `5 == 5`, it returns `true`.
7. `f(2, 5)` returns that `true`.
8. `f(1, 4)` sees `true` from its give call. It returns `true` at once.
9. `f(0, 0)` does the same. `cur = [1, 2]` is the answer.

Only **5 calls**. The full tree for `n = 3` has `2^4 − 1 = 15` calls. On bill 1 of the second sample, `5 2 7 3 1` with `k = 6`, the search makes 31 calls out of 63.

> **Note:** Only the base case looks at `sum == k`. A middle frame never decides by itself. It just passes on the `true` or `false` it got from below. This is the leap of faith: trust that the call below answers its own question.

Bill 2, `a = 1 2`, `k = 4`, has no answer. The search visits all 4 leaves (sums 3, 1, 2 and 0), every give is undone, and `f(0, 0)` returns `false`. We print `-1`, and `cur` is empty again, as it should be.

Let's do one more hand run, on `2 3 5 1` with `k = 5`, because here the order really decides the answer. Two sets work: packets 1 and 2 (`2 + 3`), and packet 3 alone.

```text
f(0, 0)  give 2
  f(1, 2)  give 3
    f(2, 5)  give 5
      f(3, 10)  give 1 -> leaf 11, false; pop; keep 1 -> leaf 10, false
      f(3, 10) returns false; pop 3
    f(2, 5)  keep 5
      f(3, 5)  give 1 -> leaf 6, false; pop; keep 1 -> leaf 5, true
  true goes up: cur = [1, 2]
```

The search spends a few leaves in the subtree that gives packet 3 as well, and they all fail. Then the leaf "give 1, give 2, keep 3, keep 4" has sum 5, and the search stops. Packet 3 alone is a later leaf, on the right half of the tree, and it is never reached.

Count the frames on the stack at the moment of the `true`: `f(0)`, `f(1)`, `f(2)`, `f(3)` and the leaf `f(4)`. That is `n + 1 = 5` frames. Each of the four non-leaf frames will run exactly one more line, `return true`, and then it is gone. So the cost of "stopping" is tiny: one return per level.

Why is it safe that `f(1, 2)` never tries "keep packet 2"? Because the statement says Harish takes packet 2 **whenever some way with it exists**, and we have just found one. Any way that keeps packet 2 comes later in his order, so it can never be the answer. The early return is not only faster; it is exactly the rule of the statement.

Now some wrong turns worth seeing.

**Wrong turn 1: search everything and keep the last answer.** The function returns nothing. At each good leaf it saves a copy of `cur`:

```python
def find_all(a, i, s, k, cur):
    global best
    if i == len(a):
        if s == k:
            best = list(cur)
        return
    cur.append(i + 1)
    find_all(a, i + 1, s + a[i], k, cur)
    cur.pop()
    find_all(a, i + 1, s, k, cur)
```

Every new answer overwrites the old one. At the end, `best` holds the **last** way in Harish's order. For `1 1 1 1 1 1` and `k = 3` it prints `4 5 6`. It is also slow: it always visits all `2^n` leaves. **Lesson: to keep the first answer, stop at the first answer. A bool return is the tool that stops every frame.**

**Wrong turn 2: keep before give.** Swap the two branches. The search still finds a set that adds to `k`, so it looks right on many tests. But it finds the leftmost leaf of a **different** tree. For `2 3 5 1` and `k = 5` it prints `3` instead of `1 2`. **Lesson: when the statement fixes an order, the order of your recursive calls is part of the answer.**

**Wrong turn 3: forget the pop.** In Java:

```java
cur.add(i + 1);
if (findFirst(a, i + 1, sum + a[i], k, cur)) return true;
return findFirst(a, i + 1, sum, k, cur);   // i + 1 is still in cur
```

The `sum` is still right, because it is a parameter: each frame has its own copy. But `cur` is **one shared list**. In the hand run above, step 5 does not pop 3, so the answer prints as `1 2 3`, while the packets given add up to only 5. **Lesson: everything you push before a call, you pop after it, unless you are returning the answer.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case check `sum == k` **only at `i == n`**? Yes. Every packet must be decided first.
- Is "give" tried **before** "keep"? Yes.
- On `true`, do we return **without** popping? Yes: `cur` is the answer.
- On `false`, do we pop **before** the keep call? Yes.
- Is `cur` shared, not copied? In C++ it is passed as `vector<int>&`; in Java it is one `ArrayList`, and `cur.remove(cur.size() - 1)` removes the last element by index. In C, `cur` is an array with its length `len`.
- Is the depth safe? At most 21 frames.
- Is `cur` printed only when the first call returns `true`? Yes, else we print `-1`.

A few language notes. In C++ the list is `vector<int>& cur`, with `push_back` and `pop_back`. In Java it is an `ArrayList<Integer>`, with `add` and `remove(cur.size() - 1)`; the plain `remove(x)` with an `int` removes by **index**, so always pass the last index, never the value. In Python, `cur.append` and `cur.pop()`. In C there is no list, so we keep an array `cur` and its length `len`, and "pop" is just `len--`. We print `cur` only once, in `main`, after the first call returns `true`. We never copy it inside the recursion, so the search uses no extra memory.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the leaves return `false` or `true`, a failed give is undone, and the first `true` goes up through every frame.

[[visual:first-bill-dry-run]]

### What is the time complexity?

In the worst case there is no answer, or the answer is one of the last leaves. Then the search visits the whole tree: `2^(n+1) − 1` calls, each doing `O(1)` work. The time complexity is `O(2^n)` per bill, about 2.1 million calls for `n = 20`. With `t ≤ 3` that is fast in every language, Python included. When the answer comes early, the search stops early and is much faster.

### What is the space complexity?

The stack holds at most `n + 1` frames, and `cur` holds at most `n` indices. So `O(n)`. We never build the list of all choices.

### Interesting observations

- The same tree serves three questions. **Print all** visits every leaf. **Count** adds up the leaves. **Find one** returns a bool and stops. Only the base case and the combine step change.
- The answer is the leftmost good leaf. This is the same as the **largest** mask when packet 1 is the leftmost bit, which is why the brute force loops down from `2^n − 1`.
- Every value is positive, so a branch whose `sum` has passed `k` can never come back. Stopping such branches is called **pruning**. It does not change the answer, and you will use it in later problems. Here the plain search is already fast enough.
- `sum` needs no undo because it is a **parameter**: each frame has its own. `cur` needs an undo because it is **shared**.

### Common mistakes

- Searching on after the first answer, and printing the last one found.
- Trying "keep" before "give".
- Forgetting to pop after a failed give.
- Popping after a successful give too: the indices disappear on the way up, and you print a shorter, wrong list.
- In C++, taking `cur` by value (`vector<int> cur`): each frame gets its own copy, and the answer is lost when the frames return. Pass it as `vector<int>& cur`.
- Printing 0-based indices.

### Edge cases our tests check

One packet that is the bill or is too big; `k` above the total; `k` equal to the total (all indices); equal packets (the first ones, not the last ones); a single packet that works but a pair before it comes first; the last packet alone as the only answer, found at the end of a long search; three bills with no answer and `n = 20`, the full `2^20` leaves each.

### Interview follow-ups

- "Print the **last** way instead." Swap the order: keep before give, and stop at the first `true`.
- "Print the way with the **fewest** packets." The first way is not always the smallest. You must search all leaves and keep the best, or search by size.
- "What if `n = 40`?" `2^40` leaves is too many. Split the packets into two halves and combine the half sums: that is meet in the middle, a later problem in this chapter.
- "Only say yes or no, and also count the ways." For yes or no, the same bool function works and `cur` is not needed. For the count, return a number instead: a leaf returns 1 or 0, and a node returns the give count plus the keep count. A count can never stop early, because every leaf matters.
- "What if packets can be negative?" The search still works, but pruning on `sum > k` becomes wrong.

**Reflection links a new idea to an old one: a `break` stops one loop, and a bool return is the `break` of a recursion; it stops every frame on the path from the answer up to the first call.**
