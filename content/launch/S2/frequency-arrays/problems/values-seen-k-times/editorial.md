## Problem

**We get `n` ride numbers, each from `0` to `100000`, and a number `k`. Inside a function `valuesSeenK(a, k)` we must return every value that appears exactly `k` times, from smallest to largest. If there is none, the program prints `NONE`.**

```text
Input                Output
8 2                  5 9
5 3 5 9 3 3 0 9
```

Rides `5` and `9` sold exactly `2` tickets each. Ride `3` sold `3` and ride `0` sold `1`, so they are left out.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. One word in this statement, "exactly", decides the whole test we write.

Let's break the statement into its **key parts**:

- We get `n` **ride numbers**, one per ticket. The same number comes many times.
- We want the numbers that come **exactly** `k` times. A number that comes `k + 1` times is **not** an answer. This is important.
- The answer can have many numbers. They must be printed **from smallest to largest**, not in the order of the input.
- The answer can be **empty**. Then the line is `NONE`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> valuesSeenK(const vector<int>& a, int k) {
    // count how many times each value appears
    // then walk the counts and keep every value whose count is k
    return found;
}
```

We don't know the body yet. But we know what goes in (the array and `k`), what comes out (a list of values, maybe empty), and that the answer comes from **how many times each value appears**.

### Questions about the array

- Can the array be empty? **No**. There is at least 1 ticket.
- How long can it be? **Up to 10^5 tickets.**
- Is it sorted? **No**.

### Questions about the values

- Can a value be `0`? **Yes**. So box `0` is a real box.
- What is the biggest value? **100000.** Small enough for one box per value.

### Questions about k

- Can `k` be `1`? **Yes**. Then we want the numbers that come once.
- Can `k` be bigger than every count? **Yes**. Then the answer is `NONE`.

> **Note:** "Exactly", "at least" and "at most" are three different tests: `==`, `>=` and `<=`. Underline that word in the statement before you write the `if`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
k = 2:  5 3 5 9 3 3 0 9   ->  5 9
```

**Why this example?** It has counts of `1`, `2` and `3`. Only the exact count `2` is an answer, and the count `3` is the trap. It also has the value `0`.

```text
k = 4:  1 1 1 1 1 2   ->  NONE
```

**Why this example?** No value comes exactly `4` times, so the answer is empty. Value `1` comes `5` times, which is more than `4`, but that is still not an answer.

```text
k = 2:  9 9 8 8 7 7 7   ->  8 9
```

**Why this example?** The answers come in the input as `9` before `8`, but we must print them from smallest to largest.

We will use the first example for our hand run. It is small and it has every kind of count.

Some observations:

- The answer depends only on the **count** of each value, not on the order of the tickets.
- A value is an answer when its count is **equal** to `k`. Nothing else matters.
- If we look at the values from `0` upward, the answers come out already sorted.

### Brute force

The most direct idea: for every different value, count it again over the whole array.

```python
found = []
for v in sorted(set(a)):
    if a.count(v) == k:
        found.append(v)
```

This is correct. But `a.count(v)` walks the whole array each time, so the work is about `n * n`. For `10^5` tickets with many different values, that is about `10^10` steps: far too slow.

### Optimal

We use the **count array** from the lesson. Its size is **the largest value + 1**, because box `0` is used too. For each value `x` we do `cnt[x] += 1`. Then we walk the boxes from `0` to `top` once:

```python
for v in range(top + 1):
    if cnt[v] == k:
        found.append(v)
```

Let's run it by hand on `5 3 5 9 3 3 0 9` with `k = 2`. Here `top = 9`, so we make 10 boxes. After counting: `cnt[0] = 1`, `cnt[3] = 3`, `cnt[5] = 2`, `cnt[9] = 2`, and the rest are `0`. Now the walk, from box `0`:

- `v = 0`: `cnt[0] = 1`. Not `2`. Skip.
- `v = 1`, `v = 2`: `0`. Skip.
- `v = 3`: `cnt[3] = 3`. Not `2`. Skip. **This is the box the trap would take.**
- `v = 4`: `0`. Skip.
- `v = 5`: `cnt[5] = 2`. Equal to `k`, so `found = [5]`.
- `v = 6`, `v = 7`, `v = 8`: `0`. Skip.
- `v = 9`: `cnt[9] = 2`. `found = [5, 9]`.

The list is `5 9`, already in increasing order, because the walk goes up.

A wrong turn worth seeing: a quick first try writes `cnt[v] >= k`. On our example it prints `3 5 9`, because ride `3` sold `3` tickets, which is at least `2`. Another slip is the empty case. If no box holds `k`, a loop that prints values prints nothing at all, and an empty line is a wrong answer. **Lesson: read "exactly" as `==`, and always ask "what if nothing matches?"**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the count array size the largest value **+ 1**? Yes, `top + 1`.
- Does the walk include box `top`? Yes, `v <= top`.
- Is the test `== k`, not `>= k`? Yes.
- What is printed when the list is empty? `NONE`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: first the tickets fill the boxes, then the walk picks the boxes that hold exactly `2`.

[[visual:seen-k-dry-run]]

### What is the time complexity?

Counting takes `O(n)` and the walk takes `O(top)`, at most about `10^5` steps. So the time complexity is `O(n + top)`.

### What is the space complexity?

`O(top)` extra for the count array, plus the answer list.

### Interesting observations

- Walking the boxes in order gives a sorted answer for free. We never sort.
- The same walk answers "exactly", "at least" and "at most" questions. Only the test changes.
- The answer can be long: with `k = 1` and all different values, every value is printed.

### Common mistakes

- Writing `>= k`, which also prints values seen more than `k` times.
- Printing an empty line instead of `NONE`.
- Printing values in input order instead of increasing order.
- Making `top` boxes instead of `top + 1`, so the largest value writes outside the array.

### Edge cases our tests check

One ticket, the values `0` and `100000`, `k = 1`, `k = n`, one value seen more than `k` times (the `>=` trap), no answer at all (`NONE`), and answers that come in the input in the wrong order.

### Interview follow-ups

- "Print the values seen at least `k` times." Change the test to `>=`.
- "The values go up to `10^9`." Use a hash map, then sort its keys; that comes in stage S3.

**Reflection links a new idea to an old one: one count array, one walk, and the question decides only the test inside the `if`.**
