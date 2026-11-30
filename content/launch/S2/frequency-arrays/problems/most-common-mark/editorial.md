## Problem

**`n` marks are whole numbers from `0` to `100`. Print the mark that the most students got, and how many got it. On a tie, print the smallest such mark. Write `mostCommonMark(marks)`.**

```text
Input                    Output
7                        45 3
45 82 45 90 82 45 82
```

Both `45` and `82` appear three times. The tie goes to the smaller mark, so the answer is `45 3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** When a problem asks for "the most", always ask "and if two are equal?" before you code. The tie rule decides one comparison sign, and that sign is the most common bug here.

Let's break the statement into its **key parts**:

- We get `n` **marks**, each from **`0` to `100`**.
- We need the mark with the **biggest count**, not the biggest mark.
- We print **two numbers**: the mark and its count.
- On a **tie**, the **smallest** mark wins. This is important.

Before any logic, let's write the shape of the code we will fill in:

```cpp
struct MarkCount {
    int mark;
    int count;
};

MarkCount mostCommonMark(const vector<int>& marks) {
    // return the most common mark and its count
}
```

We return a small record with two fields, because the answer is two numbers that belong together.

### Questions about the marks

- Can there be zero students? **No**, `n ≥ 1`.
- Can a mark be `0`? **Yes**. A student who was absent or left the paper blank gets `0`.
- Can a mark be `100`? **Yes**.
- Can a mark be negative or a fraction? **No**.

### Questions about the output

- Is there always an answer? **Yes**, at least one mark has a count of `1` or more.
- What if all marks are different? Then every count is `1`, all tie, and the smallest mark wins.

> **Note:** The range `0` to `100` has **101** values, not `100`. Counting both ends is a habit worth building.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
37               ->  37 1
```

**Why this example?** One student. The smallest input still needs a real answer, with count `1`.

```text
0 100 0 55 0     ->  0 3
```

**Why this example?** The winner is mark `0`, the first box. Any code that forgets box `0` fails here.

```text
45 82 45 90 82 45 82   ->  45 3
```

**Why this example?** Two marks tie at the top, and the bigger one, `82`, is the last value in the input. It checks the tie rule. We will use it for the hand run.

Some observations:

- The answer depends only on **how many times** each mark appears, not on the order.
- There are only `101` possible marks, so a count array with `101` boxes is cheap.
- Once the counts are ready, "most common" is just **the biggest box**, and we keep its **index**, because the index is the mark.

### Brute force

For every mark `v` from `0` to `100`, walk the whole list and count `v`. Keep `v` if its count is bigger than the best so far.

```python
best_mark, best_count = -1, -1
for v in range(0, 101):
    c = 0
    for x in marks:
        if x == v:
            c += 1
    if c > best_count:
        best_mark, best_count = v, c
```

This is correct, and with `101` marks it is even fast enough. But it reads the list `101` times to answer one question. If the marks were out of `1000` or `10^5`, it would be far too slow.

### Optimal

Let's split the work into two simple loops.

**Loop 1: count.** `cnt` has `101` boxes, all `0`. For every mark `x`, do `cnt[x]++`.

**Loop 2: find the biggest box.** Start with `best = 0`, the first box. Walk `v` from `1` to `100`. If `cnt[v] > cnt[best]`, set `best = v`.

Why does this give the smallest mark on a tie? We walk **upward**, and we change `best` only on a **strictly bigger** count. A later mark with an **equal** count never replaces an earlier, smaller one.

```python
def most_common_mark(marks):
    cnt = [0] * 101
    for i in range(len(marks)):
        x = marks[i]
        cnt[x] += 1
    best = 0
    for v in range(1, 101):
        if cnt[v] > cnt[best]:
            best = v
    return best, cnt[best]
```

Let's run it by hand on `45 82 45 90 82 45 82`, starting from index 0.

Loop 1: `cnt[45]` goes `1`, `2`, `3`; `cnt[82]` goes `1`, `2`, `3`; `cnt[90]` becomes `1`. Every other box stays `0`.

Loop 2, with `best = 0` and `cnt[0] = 0`:

- `v = 1` to `44`: each count is `0`, and `0 > 0` is false.
- `v = 45`: `3 > 0`, so `best = 45`.
- `v = 82`: `3 > 3` is false, so `best` stays `45`.
- `v = 90`: `1 > 3` is false.

We return `45` and `cnt[45] = 3`.

A wrong turn worth seeing: write `>=` instead of `>`. At `v = 82`, `3 >= 3` is true, so `best` moves to `82`, and we print `82 3`. **Lesson: walking up with `>` keeps the first (smallest) winner; `>=` keeps the last (largest).**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `cnt` have `101` boxes, so that `cnt[100]` is legal? Yes.
- Does `best` start at box `0`, so mark `0` is a candidate? Yes.
- Is the comparison strict `>`? Yes, for the tie rule.
- Do we return the count of `best`, not of the last `v`? Yes: `cnt[best]`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the counting loop, then the walk that picks the best box.

[[visual:most-common-mark-dry-run]]

### What is the time complexity?

Loop 1 is `O(n)`. Loop 2 always walks `101` boxes, a fixed amount. The time complexity is `O(n + 101)`, which is `O(n)`.

### What is the space complexity?

`O(101)` extra for the count array, a fixed size.

### Interesting observations

- This is the old "running maximum" walk, but over the **count array** instead of the input.
- The tie rule comes from two choices together: the **direction** of the walk and the **comparison** sign.
- Keeping the **index** of the best box, not only its count, is what gives us the mark.

### Common mistakes

- Using `>=`, which gives the largest mark on a tie.
- Starting the walk at mark `1`, so box `0` is never checked.
- Making `100` boxes, so `cnt[100]` is out of range.
- Printing the biggest count but the wrong mark, because the index was not saved.

### Edge cases our tests check

One student, mark `0` as the winner, mark `100` as the winner, every mark equal, all marks different, three marks tied, ties where the bigger mark comes first in the input, and `10^5` marks.

### Interview follow-ups

- "What if the largest mark should win a tie?" Walk downward with `>`, or upward with `>=`.
- "What about the **least** common mark that appears at least once?" Same walk, skip boxes with `0`, and keep the smallest count.

**Reflection links a new idea to an old one: "most common" is the running maximum you already know, done over the counts.**
