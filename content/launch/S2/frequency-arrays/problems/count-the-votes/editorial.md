## Problem

**`n` slips carry candidate numbers from `1` to `m`. Print how many slips each candidate got, from candidate `1` to candidate `m`, on one line. Write `countVotes(votes, m)`, which returns a count array.**

```text
Input              Output
7 4                1 3 1 2
2 4 2 1 2 4 3
```

Candidate `2` is on three slips, candidate `4` on two, and candidates `1` and `3` on one each. The four numbers add up to the seven slips.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about the **range of the values** before anything else. "How big can a value be?" decides whether a count array is even possible.

Let's break the statement into its **key parts**:

- We get `n` **slips**, and each slip holds **one candidate number**.
- Candidate numbers go from **`1` to `m`**, and `m` is at most `1000`.
- We print **`m` numbers**, one per candidate, **in candidate order**, not in slip order.
- A candidate with **no slip still gets a `0`** in its place. This is important: the line always has exactly `m` numbers.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> countVotes(const vector<int>& votes, int m) {
    // return cnt, where cnt[c] = number of slips that say c
}
```

We don't know the body yet. But we know what goes in (the slips and `m`), and what comes out (one count per candidate).

### Questions about the slips

- Can there be zero slips? **No**, `n ≥ 1`.
- Can a slip hold `0` or a number above `m`? **No**, every slip is between `1` and `m`.
- Can many slips hold the same number? **Yes**, that is the whole point.
- How many slips at most? **`10^5`**.

### Questions about the output

- One line, `m` numbers, single spaces.
- Can a count be `0`? **Yes**, and it must be printed.
- Can a count overflow? **No**, a count is at most `n = 10^5`.

> **Note:** "Can a candidate get zero votes?" looks small, but it changes the output. If we print only the candidates we saw, the numbers move to the wrong places.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
m = 3, slips 1 2 3   ->  1 1 1
```

**Why this example?** It is the simplest case: every candidate gets exactly one slip, so we can check the order of the output.

```text
m = 6, slips 6 6 1 6 1   ->  2 0 0 0 0 3
```

**Why this example?** Four candidates get nothing, and the last candidate `m` wins. It checks the zeros and the biggest candidate number together.

```text
m = 4, slips 2 4 2 1 2 4 3   ->  1 3 1 2
```

**Why this example?** It is random, every candidate gets something, and the slips are mixed, so the order of slips is not the order of the output. We will use it for the hand run.

Some observations:

- Each slip changes **exactly one** count.
- The answer for candidate `c` depends only on how many slips equal `c`.
- `m` is at most `1000`, so **one box per candidate** is cheap.

### Brute force

The most direct idea: for each candidate `c` from `1` to `m`, walk all the slips and count the ones that equal `c`.

```python
for c in range(1, m + 1):
    total = 0
    for v in votes:
        if v == c:
            total += 1
    print(total)
```

This is correct. But it reads every slip `m` times. With `10^5` slips and `1000` candidates that is `10^8` comparisons. Python would not finish in time.

### Optimal

Let's flip it. Instead of asking every candidate to look at all slips, let **every slip go to its candidate**. Keep one box per candidate number, all starting at `0`. For a slip that says `v`, do **`cnt[v]++`**. That is the whole idea of a count array.

How many boxes? The candidate numbers are `1` to `m`, and candidate `c` lives in box `c`. So box `m` must exist. **Boxes go from `0` to `m`, which is `m + 1` boxes.** Box `0` is never used, and that is fine: wasting one box keeps every index equal to the candidate number.

```python
def count_votes(votes, m):
    cnt = [0] * (m + 1)
    for i in range(len(votes)):
        v = votes[i]
        cnt[v] += 1
    return cnt
```

Let's run it by hand on `2 4 2 1 2 4 3`, starting from index 0, with `cnt = [0, 0, 0, 0, 0]`:

- `i = 0`: `v = 2`, so `cnt[2]` becomes `1`.
- `i = 1`: `v = 4`, so `cnt[4]` becomes `1`.
- `i = 2`: `v = 2`, so `cnt[2]` becomes `2`.
- `i = 3`: `v = 1`, so `cnt[1]` becomes `1`.
- `i = 4`: `v = 2`, so `cnt[2]` becomes `3`.
- `i = 5`: `v = 4`, so `cnt[4]` becomes `2`.
- `i = 6`: `v = 3`, so `cnt[3]` becomes `1`.

Now `cnt = [0, 1, 3, 1, 2]`. Printing boxes `1` to `4` gives `1 3 1 2`.

A wrong turn worth seeing: many people write `new int[m]` because "there are `m` candidates". Then the boxes are `0` to `m - 1`, and the first slip for candidate `m` does `cnt[m]++` on a box that does not exist. Java stops with `ArrayIndexOutOfBoundsException`; C++ silently writes into memory it does not own. **Lesson: the size of a count array is the biggest value plus one, not the number of values.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `cnt` have `m + 1` boxes, so that `cnt[m]` is legal? Yes.
- Does every box start at `0`? Yes: `vector<int>(m + 1, 0)` in C++, `new int[m + 1]` in Java.
- Do we print boxes `1` to `m`, not `0` to `m`? Yes, the harness does.
- Does each slip add exactly `1`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each slip, and the box it lands in.

[[visual:count-votes-dry-run]]

### What is the time complexity?

The loop reads each slip once and does one `cnt[v]++`, so filling is `O(n)`. Printing walks `m` boxes. The time complexity is `O(n + m)`, against `O(n · m)` for the brute force.

### What is the space complexity?

`O(m)` extra for the count array: at most `1001` boxes.

### Interesting observations

- The brute force asks "how many slips are `c`?" `m` times. The count array answers all `m` questions in one pass.
- **The value is the index.** That only works because the values are small whole numbers.
- Walking the boxes in order prints the candidates in order for free.

### Common mistakes

- Making `m` boxes instead of `m + 1`. The vote for candidate `m` goes out of range.
- Printing from box `0`. The line gets an extra `0` at the front.
- Printing only the candidates with votes. The zeros vanish and every number shifts.

### Edge cases our tests check

One slip and one candidate, every slip for candidate `m`, candidate `m` with no slips, all candidates with one slip, `999` zeros on one line, and `10^5` slips.

### Interview follow-ups

- "Who won?" Walk boxes `1` to `m` and keep the biggest count, the next problem.
- "What if candidate numbers were up to `10^9`?" A count array is too big; a hash map counts only the numbers that appear.

**Reflection links a new idea to an old one: a count array is the old "add 1 to a counter", with one counter per value and the value as its index.**
