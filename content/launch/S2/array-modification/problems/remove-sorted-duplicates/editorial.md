## Problem

**We get a roll of token numbers in non-decreasing order, where a number can repeat. We must keep one copy of each number, in order, in the same array, and return how many numbers are kept, using a write index inside a function `removeDuplicates(a)`.**

```text
Input                                       Output
10                                          6
204 204 207 207 207 210 215 215 220 231     204 207 210 215 220 231
```

`204` came out twice, `207` three times and `215` twice. One copy of each leaves `6` numbers.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one answer, "the roll is sorted", decides the whole idea.

Let's break the statement into its **key parts**:

- We get `n` token numbers, and they are in **non-decreasing order**: each number is equal to or bigger than the one before it.
- We keep **one copy of each number**, and the order stays the same.
- We change the array **in place** and **return the count**. The harness prints the count and the first that many boxes. What sits in the boxes after them does not matter.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int removeDuplicates(vector<int>& a) {
    int write = 1;
    // walk over a; copy a value to a[write] when it is new
    return write;
}
```

We don't know the loop yet. But we know what comes in (the array, by reference `&`), what goes out (one number), and that the kept values must end up in boxes `0` to `write - 1`.

### Questions about the roll

- Can the roll be empty? **No**. There is at least 1 token.
- How long can it be? **Up to 10^5 tokens.**
- Is it sorted? **Yes**, non-decreasing.
- Can a number repeat? **Yes**, any number of times, even across the whole roll.

> **Note:** "Is it sorted?" is the key question here. Because the roll is sorted, all copies of a number sit **next to each other**. A repeat can only be the same as the value just before it.

### Questions about the output

- Line 1 is the count `m`, line 2 is the `m` numbers with single spaces. Since `n ≥ 1`, `m ≥ 1`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
204 204 207 207 207 210 215 215 220 231   ->  204 207 210 215 220 231
```

**Why this example?** It has runs of length 2 and 3, single values, and a single value at the very end. It is the first sample, and we will use it for our hand run.

```text
7 7 7 7   ->  7
```

**Why this example?** The whole roll is one run. The answer has only one value, so the count must be `1`, not `0` and not `4`.

```text
5 5 7 7 9 9   ->  5 7 9
```

**Why this example?** Every value repeats. Any idea that compares with the wrong box, for example always with `a[0]`, keeps extra copies here.

Some observations:

- `a[0]` is **always kept**: nothing comes before it.
- A value is new exactly when it is **different from the last value we kept**.
- The kept values move only to the left or stay in place, never to the right. So we can write them into the same array while we read it.

### Brute force

The most direct idea: build a new list, and add each value only if the new list does not have it yet.

```python
kept = []
for v in a:
    if v not in kept:
        kept.append(v)
```

This is correct, and it works even when the roll is not sorted. But `v not in kept` walks the whole new list each time. With `10^5` different numbers that is about `5·10^9` steps, far too slow. It also uses a second list, and the problem asks us to work in place.

### Optimal

We use the **write index** from the lesson. `read` walks over every box. `write` is the next free box of the clean part. The clean part is `a[0]` to `a[write - 1]`, and its last value is `a[write - 1]`.

```python
def remove_duplicates(a):
    write = 1
    for read in range(1, len(a)):
        if a[read] != a[write - 1]:
            a[write] = a[read]
            write += 1
    return write
```

Let's run it by hand on the first sample, starting from index `0`. `a[0] = 204` is kept, so `write = 1`.

- `read = 1`: `a[1] = 204`, the last kept is `a[0] = 204`. Equal, skip.
- `read = 2`: `207 != 204`. Copy to `a[1]`, `write = 2`.
- `read = 3` and `read = 4`: both `207`, equal to `a[1] = 207`. Skip.
- `read = 5`: `210 != 207`. Copy to `a[2]`, `write = 3`.
- `read = 6`: `215 != 210`. Copy to `a[3]`, `write = 4`.
- `read = 7`: `215`, equal. Skip.
- `read = 8`: `220 != 215`. Copy to `a[4]`, `write = 5`.
- `read = 9`: `231 != 220`. Copy to `a[5]`, `write = 6`.

We return `6`, and boxes `0` to `5` hold `204 207 210 215 220 231`.

A wrong turn worth seeing: a common first try is "keep `a[i]` when `a[i] != a[i + 1]`". It looks natural, but the loop must stop at `n - 2` so that `a[i + 1]` exists, and then the last value is never kept: on our sample it prints `5` numbers without `231`. Another slip is comparing with `a[0]` instead of `a[write - 1]`: on `5 5 7 7 9 9` it keeps `5 7 7 9 9`. **Lesson: compare with the last value you kept, which is `a[write - 1]`, not with a neighbour that may not exist and not with a fixed box.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `write` start at `1`, because `a[0]` is always kept? Yes.
- Does `read` start at `1`? Yes, `a[0]` is already in place.
- Do we compare with `a[write - 1]`? Yes.
- Do we return `write`, not `n`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: where `read` finds a new number and where `write` puts it.

[[visual:sorted-duplicates-dry-run]]

### What is the time complexity?

`read` visits each box once, and each visit is one comparison and at most one copy, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: two indexes. We change the array the caller gave us.

### Interesting observations

- The sorted order is what makes one comparison enough. In an unsorted roll, a repeat can be far away, and we would need more.
- `write` never passes `read`, so a copy never destroys a value we have not read yet.
- The old values after box `write - 1` are still there. The count tells the caller where the clean part ends.

### Common mistakes

- Comparing with `a[i + 1]` and losing the last value.
- Comparing with `a[0]` instead of the last kept value.
- Returning `n` instead of `write`, which prints the stale boxes too.
- Starting `write` at `0` and then reading `a[write - 1]`, which is `a[-1]`.

### Edge cases our tests check

One token, two equal and two different tokens, a roll with no repeats, a roll that is one long run, a run at the end, every value twice, the biggest number `1000000`, and rolls of `100000` tokens.

### Interview follow-ups

- "Keep at most two copies of each value." Compare with `a[write - 2]` instead, and start `write` at `2`.
- "What if the array is not sorted?" Then repeats are not next to each other, and you need a set or sorting first.

**Reflection links a new idea to an old one: this is the same write index as removing a value, only the test "keep it?" now looks at the last kept box.**
