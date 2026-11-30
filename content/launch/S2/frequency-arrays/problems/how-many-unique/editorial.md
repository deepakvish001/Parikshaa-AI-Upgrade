## Problem

**We get `n` book codes, each from `0` to `1000000`. We must return two numbers: how many different codes appear, and how many codes appear exactly once, inside a function `uniqueCounts(a)`.**

```text
Input                Output
8                    5 3
4 0 7 4 2 7 7 9
```

The different codes are `0`, `2`, `4`, `7` and `9`, so the first number is `5`. Only `0`, `2` and `9` appear once, so the second number is `3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one answer, the range of the values, decides the whole method.

Let's break the statement into its **key parts**:

- We get `n` **book codes**, one per borrowing. The same code can come many times.
- The first answer is the number of **different** codes. A code that comes 3 times adds `1`, not `3`.
- The second answer is the number of codes that come **exactly once**. A code that comes 2 times adds nothing here.
- So every code that is counted in the second answer is also counted in the first. The second number is never bigger than the first.

Before any logic, let's write the shape of the code we will fill in:

```cpp
UniqueCounts uniqueCounts(const vector<int>& a) {
    // count how many times each value appears
    // then walk the counts and fill distinct and once
    return {distinct, once};
}
```

We don't know the body yet. But we know what goes in (the array), what comes out (two numbers in a small record), and that both answers come from **how many times each value appears**.

### Questions about the array

- Can the array be empty? **No**. There is at least 1 code.
- How long can it be? **Up to 10^5 codes.**
- Can codes repeat? **Yes**. That is the whole point.
- Is it sorted? **No**.

### Questions about the values

- Can a code be negative? **No**. Codes start at `0`.
- Can a code be `0`? **Yes**. So box `0` of our count array is a real box.
- What is the biggest code? **1000000.** That is small enough for one box per value.

> **Note:** "How big can a value be?" is the question that picks the tool. Up to about `10^6`, a count array works. Up to `10^9`, we would need hashing, which comes in stage S3.

### Questions about the output

- Two numbers on one line. The first is at least `1`, because there is at least one code. The second can be `0`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 0 7 4 2 7 7 9   ->  5 3
```

**Why this example?** It has codes that come once, twice and three times, and it has the code `0`. All three kinds of count show up in eight numbers.

```text
1000000 5 1000000 5 5 1000000   ->  2 0
```

**Why this example?** Nothing comes exactly once, so the second answer is `0`. And it has the biggest code, `1000000`, which lives in the very last box.

```text
3 3   ->  1 0
```

**Why this example?** Two borrowings of one book. One different code, and zero codes that come once. A code that repeats must still count as different.

We will use the first example for our hand run. It is small, it has every kind of count, and it uses box `0`.

Some observations:

- Both answers depend only on the **count** of each value, not on the order.
- A value with count `0` did not appear. Count `1` means "once". Count `2` or more means "repeated", but still "different".
- So the first answer is the number of boxes with `cnt[v] > 0`, and the second is the number of boxes with `cnt[v] == 1`.

### Brute force

The most direct idea: keep a list of the codes we have already seen. For each code, if it is not in the list, add it. Then, for each code in that list, count it again over the whole array.

```python
different = []
for x in a:
    if x not in different:
        different.append(x)
once = 0
for v in different:
    if a.count(v) == 1:
        once += 1
```

This is correct. But `x not in different` and `a.count(v)` each walk a whole list, so the work is about `n * n`. For `10^5` codes that is `10^10` steps: far too slow.

### Optimal

We use the **count array** from the lesson. Its size must be **the largest value + 1**, because box `0` is used too. We first find the largest code, `top`, then make `top + 1` boxes, all `0`. For each code `x` we do `cnt[x] += 1`. Then we walk the boxes from `0` to `top` once:

```python
for v in range(top + 1):
    if cnt[v] > 0:
        distinct += 1
    if cnt[v] == 1:
        once += 1
```

Let's run it by hand on `4 0 7 4 2 7 7 9`. Here `top = 9`, so we make 10 boxes. After counting: `cnt[0] = 1`, `cnt[2] = 1`, `cnt[4] = 2`, `cnt[7] = 3`, `cnt[9] = 1`, and the rest are `0`. Now the walk, from box `0`:

- `v = 0`: `cnt[0] = 1`. It is more than `0`, so `distinct = 1`. It is exactly `1`, so `once = 1`.
- `v = 1`: `cnt[1] = 0`. Nothing changes.
- `v = 2`: `cnt[2] = 1`. `distinct = 2`, `once = 2`.
- `v = 3`: `0`. Nothing.
- `v = 4`: `cnt[4] = 2`. `distinct = 3`. Not `1`, so `once` stays `2`.
- `v = 5`, `v = 6`: `0`. Nothing.
- `v = 7`: `cnt[7] = 3`. `distinct = 4`. `once` stays `2`.
- `v = 8`: `0`. Nothing.
- `v = 9`: `cnt[9] = 1`. `distinct = 5`, `once = 3`.

The answer is `5 3`. **Notice the two `if`s are separate, not `if` and `else`: a value with count `1` adds to both answers.**

A wrong turn worth seeing: a first try often uses one test, `cnt[v] == 1`, for both numbers. On our example it gives `3 3`, because `4` and `7` repeat and are never counted as different. Another slip is the walk's end. If the array has `1000001` boxes and the loop runs `v < 1000000`, box `1000000` is never seen, and the second sample prints `1 0` instead of `2 0`. **Lesson: the walk must reach the last box. If the size is `top + 1`, the loop is `v <= top`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the size of the count array the largest value **+ 1**? Yes, `top + 1`.
- Does the walk include box `top`? Yes, `v <= top`.
- Are the two tests separate `if`s? Yes, a count of `1` adds to both.
- Do we start both answers at `0`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the walk on the first sample, box by box: which boxes are full, and how the two answers grow.

[[visual:unique-counts-dry-run]]

### What is the time complexity?

Finding `top` and counting take `O(n)`. The walk takes `O(top)`, at most about `10^6` steps. So the time complexity is `O(n + top)`.

### What is the space complexity?

`O(top)` extra for the count array, about 4 MB of `int` when `top = 1000000`.

### Interesting observations

- One count array answers both questions. We only changed the test: `> 0` for "different", `== 1` for "once".
- The walk goes through the boxes in order, so it also lists the codes from smallest to largest. That is counting sort.
- The order of the input never mattered. Only how many times each value came.

### Common mistakes

- Using `cnt[v] == 1` for both answers, which misses every repeated value.
- Making `top` boxes instead of `top + 1`. In Java the largest value throws `ArrayIndexOutOfBoundsException`; in C++ it writes outside the array.
- Stopping the walk one box early, so the largest value is never counted.
- Writing `else if` for the second test, so a value with count `1` is counted only once.

### Edge cases our tests check

One code, the codes `0` and `1000000`, every code equal, every code different, every code exactly twice (the second answer is `0`), the largest code appearing exactly once, and long lists of `100000` codes.

### Interview follow-ups

- "Now print how many codes appear exactly `k` times." The same walk, with the test `cnt[v] == k`.
- "The codes go up to `10^9`." A count array is too big; use a hash map, the same idea with only the boxes you need.

**Reflection links a new idea to an old one: a count array turns "how many times?" into one box, and every question about repeats becomes a walk over those boxes.**
