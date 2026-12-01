## Problem

**A pile of `n` answer copies is a chain: `h` is on top and `next[i]` is the copy under `i` (`0` = none). Relink it so every copy with marks below `x` comes first and all other copies come after, each group in its old order, with `O(1)` extra memory. Print the copy numbers of the new pile from the top.**

```text
Input                       Output
1                           3 7 5 6 1 2 4
7 6 40
40 71 32 60 39 55 18
7 4 1 5 0 3 2
```

From copy 6 the pile is `6 3 1 7 2 4 5`, and the marks along it are `55 32 40 18 71 60 39`. Copies `3`, `7` and `5` are below 40, so they go on top; copy `1` has exactly 40 and stays in the second group.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask two things before coding: "Where does a value equal to `x` go?" and "Must each group keep its order?" Here the answers are "second group" and "yes". The second answer rules out the quick swap-based partition you may know from arrays.

Let's break the statement into its **key parts**:

- Each pile is a **chain of links**: `h` is the top copy, `next[i]` is the copy under `i`.
- A copy is in the first group if its marks are **strictly below** `x`. Exactly `x` is **not** below.
- Both groups keep their **old order**. This is called a **stable** partition.
- We **relink**: only `next` links change, and the extra memory is `O(1)`.
- The **top copy can change**. If the old top is not below `x` but some copy under it is, that copy becomes the new top.
- We print **copy numbers**, so the order inside each group is visible in the output.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int partitionCopies(const vector<int>& marks, vector<int>& nxt, int head, int x) {
    // walk the pile once; send each copy to the low pile or the high pile
    // join the two piles; return the new top
}
```

We don't know every line yet. But we know what goes in (marks, links, the top copy and `x`) and what comes out (the new top copy). The new order lives inside `nxt`. In C++ the name is `partitionCopies`, not `partition`, because `std::partition` exists and `using namespace std` could pick it.

### Questions about the input

- Can a pile have one copy? **Yes.** Then nothing changes.
- Can every copy be below `x`? **Yes**, for example with `x = 101`. Then nothing changes.
- Can no copy be below `x`? **Yes**, for example with `x = 0`. Then nothing changes either.
- Can many copies have exactly `x` marks? **Yes.** They all go to the second group.
- Are the copy numbers `1, 2, 3, …` along the pile? **No.** Only the chain gives the order.
- How big? **Up to `10^4` piles, with at most `5 · 10^4` copies in total.**

### Questions about the output

- What do we print? **Copy numbers**, not marks, from the new top.
- Can two outputs be correct? **No.** Both groups keep their order, so the answer is fixed.

> **Note:** "Nothing changes" appears three times above, and each one is a test: one copy, every copy low, no copy low. A correct partition must handle all three without a special `if`.

### Choosing what to store

The input is an **array pool**: copy `i` is node `i`, `marks[i]` is its value and `nxt[i]` is its `next`, with `0` as null. We add two dummy tops in two spare slots: `n + 1` for the low pile and `n + 2` for the high pile. With real nodes, they are two `Node` objects whose values do not matter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each pile by marks, top first, with `x = 50`.

```text
10 90 20 80        ->  10 20 | 90 80
```

**Why this example?** Low and high copies take turns. Each group keeps its order: `10` before `20`, and `90` before `80`. Sorting is not what we want; `90` stays before `80`.

```text
90 80 70 10        ->  10 | 90 80 70
```

**Why this example?** Only the bottom copy is low, so it becomes the new **top**. The old top `90` moves down. Code that keeps the old top as the answer prints only `90 80 70`, and copy `10` is lost.

```text
70 80 10           ->  10 | 70 80
```

**Why this example?** The last copy is low. The high pile ends with `80`, and in the old pile `80` pointed to `10`. If we join the piles without clearing that link, the result is `10 70 80 10 70 80 …`, a loop.

We will use the first sample for the hand run. Its top copy is high (so the top changes), it has a copy with exactly `x` marks (the tie), and its last copy is low (so the cut matters).

Some observations:

- Each copy belongs to exactly one group, decided by one comparison: `marks < x`.
- Each group keeps the walk order, so each copy is added at the **end** of its group. An `O(1)` append needs a **tail** pointer per group.
- A group can be empty. A dummy top per group means an empty group needs no special case.
- At the end the high pile must end with `0`, and the low pile must lead into the high pile.

### Brute force

The most direct idea copies the copy numbers into two Python lists and prints them one after the other.

```python
low, high = [], []
cur = head
while cur != 0:
    (low if marks[cur] < x else high).append(cur)
    cur = nxt[cur]
print(" ".join(map(str, low + high)))
```

It is correct and `O(n)`, and it is the **checker** for our small tests. But it builds two new lists. The task wants the pile itself rearranged, with `O(1)` extra memory, because in a real program other code may hold the nodes.

What about the array partition from quick sort? It swaps values from the two ends, which is fast but **not stable**: the order inside each group gets mixed. On a list it would also need to walk backwards, which a singly linked list cannot do. So that idea does not fit here at all.

### Optimal

We build two small piles while we walk the old one: the **low** pile (marks below `x`) and the **high** pile (the rest). Each has a dummy top and a tail:

- `low_dummy` (slot `n + 1`) and `low_tail`, starting on `low_dummy`;
- `high_dummy` (slot `n + 2`) and `high_tail`, starting on `high_dummy`.

To append copy `cur` to a pile: link the old tail to `cur`, then move the tail onto `cur`. Here is the low pile growing:

```text
low_dummy -> [3]                      low_tail = 3
low_dummy -> [3] -> [7]               nxt[3] = 7, low_tail = 7
```

Notice what we change: `nxt[low_tail]` or `nxt[high_tail]`, the link of a copy we **already passed**. We never change `nxt[cur]` before reading it, so `cur = nxt[cur]` still follows the old pile. Walking and relinking at the same time is safe.

When the walk ends, two links finish the job:

```python
nxt[high_tail] = 0                  # cut: the high pile ends here
nxt[low_tail] = nxt[high_dummy]     # join: low pile -> first high copy
```

The new top is `nxt[low_dummy]`. If the low pile is empty, `low_tail` is still the low dummy, so the join makes `nxt[low_dummy]` the first high copy: the top is the old top, as it should be.

```python
def partition_copies(marks, nxt, head, x):
    n = len(nxt) - 3
    low_dummy, high_dummy = n + 1, n + 2
    low_tail, high_tail = low_dummy, high_dummy
    cur = head
    while cur != 0:
        if marks[cur] < x:
            nxt[low_tail] = cur
            low_tail = cur
        else:
            nxt[high_tail] = cur
            high_tail = cur
        cur = nxt[cur]
    nxt[high_tail] = 0
    nxt[low_tail] = nxt[high_dummy]
    return nxt[low_dummy]
```

Let's run the first sample by hand. The pile is `6 3 1 7 2 4 5`, `x = 40`, the low dummy is slot 8 and the high dummy is slot 9.

```text
cur  marks  pile   low_tail  high_tail  low pile   high pile
6    55     high   8         6          -          6
3    32     low    3         6          3          6
1    40     high   3         1          3          6 1
7    18     low    7         1          3 7        6 1
2    71     high   7         2          3 7        6 1 2
4    60     high   7         4          3 7        6 1 2 4
5    39     low    5         4          3 7 5      6 1 2 4
```

After the walk, `nxt[4]` is still `5`, from the old pile. The cut sets `nxt[4] = 0`. The join sets `nxt[5] = nxt[9] = 6`. The function returns `nxt[8] = 3`, and the walk from copy 3 prints `3 7 5 6 1 2 4`. It matches.

Three details from this run are worth saying out loud. Copy `1` has exactly `40` marks, and `40 < 40` is false, so it went to the high pile. The answer starts at copy `3`, not at the old top `6`. And the cut was needed: without it, `4` would point to `5`, and `5` now points to `6`, so the pile would go round `6 1 2 4 5 6 1 2 4 5 …` forever.

Now the second sample. With `x = 0`, nothing is below `x`: the low pile stays empty, the join sets `nxt[low_dummy] = nxt[high_dummy]`, and the pile `2 1 3` comes back unchanged. With `x = 101`, everything is low: the high pile is empty, the cut sets `nxt[high_dummy] = 0`, the join sets the last low copy's link to `0`, and `1 2` comes back unchanged. The same code covers both corners. The third pile of that sample is `4 3 2 1` with marks `49 50 49 50` and `x = 50`. Copies `4` and `2` have `49` and go low; copies `3` and `1` have exactly `50` and go high. The high tail is copy `1`, the old last copy, so the cut changes nothing there, and the answer is `4 2 3 1`.

> **Note:** This problem and "odd places first" are the same skeleton: two dummies, two tails, cut, join. Only the test inside the loop changes. When you meet a new "split by a rule, keep the order" task, start from this skeleton and change one line.

Why is this always right? Keep this true after every round: **"the low pile holds the low copies seen so far, in order; the high pile holds the high copies seen so far, in order; `cur` is the next copy of the old pile."** At the start both piles are empty and `cur` is the top: true. Each round puts `cur` at the end of the right pile and moves `cur` along old links we did not change: still true. At the end, the cut makes the high pile end properly, and the join puts the low pile first. That is exactly the answer.

Now three wrong turns worth seeing.

**Wrong turn 1: forget the cut.**

```java
lowTail.next = highDummy.next;   // join, but highTail.next still has its old value
return lowDummy.next;
```

When a low copy comes after the last high copy, the high tail still points back into the pile, and the result is a loop. The printing loop never reaches `null` and runs until it is stopped for time or memory. **Lesson: the last node of a rebuilt list keeps its old `next`. Clear it yourself.**

**Wrong turn 2: `<=` instead of `<`.** The statement says "below `x`", and a copy with exactly `x` marks is not below. With `<=`, copy `1` (40 marks) joins the low pile, and the sample prints `3 1 7 5 6 2 4`. **Lesson: read the comparison in the statement word by word; "below", "at most" and "not more than" are different tests.**

**Wrong turn 3: keep the old top.** The relinking is right, but the program prints from `head`, the old top copy. When the old top is high, it has moved down, and every low copy above it is skipped: the sample prints only `6 1 2 4`. **Lesson: when a function can change the first node, it must return the new first node, and the caller must use it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are the arrays `n + 3` long, with the dummies at `n + 1` and `n + 2`? Yes.
- Do both tails start on their dummies? Yes.
- Is the test `marks[cur] < x`, strictly? Yes.
- Do we read `nxt[cur]` after the append, which only changed a tail's link? Yes.
- Do we cut the high tail and then join? Yes, in that order.
- Does the caller print from the **returned** top? Yes, `head = partitionCopies(...)`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame sends one copy to a pile, and the last frame cuts and joins.

[[visual:copies-dry-run]]

### What is the time complexity?

The loop visits each copy once and does a constant amount of work for it: one comparison, one link change and one tail move. The cut and the join are two more steps. The time complexity is `O(n)` per pile, and `O(sum of n)`, at most `5 · 10^4`, for the whole input.

### What is the space complexity?

Apart from the input arrays, we use two dummy slots and a few variables. That is `O(1)` extra space. The brute force needed two lists that together hold all `n` copies.

### Interesting observations

- The answer's top is the first low copy if there is one, and the old top otherwise. The dummy makes both cases come out of the same line, `return nxt[low_dummy]`.
- The cut is needed only when the old last copy is low. If the old last copy is high, it is already the high tail and its `next` is already `0`. That is why the bug hides on many tests.
- With real nodes the code reads the same, with `lowTail.next = cur;` and `lowTail = cur;`. In C++ the two dummies can be plain local `Node` objects; take their addresses for the tails.
- A stable partition of an array needs an extra array. On a list it needs no extra space, because moving a node is only a link change. This is one of the places where a list beats an array.
- The loop never compares two copies with each other, only each copy with `x`. So the work does not depend on the marks at all, only on `n`.
- This loop is the core of merge sort on lists and of the partition step of quick sort on lists. Both take a list apart by a rule and put it back together with tails.

### Common mistakes

- Not cutting the high tail, so the result is a loop.
- Using `<=` where the statement says "below".
- Printing from the old top after the top has changed.
- Starting the walk from a dummy and accidentally sending the dummy into a pile.
- Forgetting that either pile can be empty; dummies handle it.
- Printing marks instead of copy numbers, which hides whether the order inside a group was kept.

### Testing against the brute force

The two-lists brute force is a perfect partner for a stress test. Generate many short piles with marks from a small range around `x`, so ties are common, plus piles whose last copy is low and piles whose top copy is high. The "no cut" bug needs a low copy at the bottom, the `<=` bug needs a tie, and the "old top" bug needs a high top copy. Give the stress script a time limit per run, so a looping program fails quickly instead of hanging.

### Edge cases our tests check

One copy (below and exactly `x`), two copies that swap, `x = 0` and `x = 101`, marks `0` and `100`, a low copy at the bottom, many ties, low and high taking turns, only the top copy low, only the bottom copy low, thousands of short piles, and piles of `5 · 10^4` copies.

### Interview follow-ups

- "Three groups: below `x`, equal to `x`, above `x`." Three dummies and three tails; cut the last tail, join the three in order.
- "Do it without dummies." Keep `lowHead`, `lowTail`, `highHead`, `highTail` as null at the start, and handle the first append to each pile with an `if`. Then join carefully when either pile is empty. The dummies remove all of that.
- "Now sort the list." Partition is half of quick sort on lists: partition around a pivot, sort both piles recursively, join them. On a list, merge sort is the more common choice.

**Reflection: to partition a list stably, append each node to the tail of its pile, cut the last tail, join the piles, and return the new first node, because it may not be the old one.**
