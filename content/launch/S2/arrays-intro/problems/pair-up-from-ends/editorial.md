## Problem

**`n` students stand in a line. Pair the first with the last, the second with the second-last, and so on, and print each pair on its own line. If `n` is odd, print the middle student alone at the end. Write it as a function `printPairs(a)`.**

```text
Input                       Output
9                           12 6
12 31 8 27 50 3 19 44 6     31 44
                            8 19
                            27 3
                            50
```

Box `0` (badge `12`) pairs with box `8` (badge `6`), box `1` with box `7`, and so on. After 4 pairs, box `4` is left in the middle, so `50` is printed alone.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "What if the count is odd?" is the question that this whole problem is built on.

Let's break the statement into its **key parts**:

- We get `n` badge numbers and store them in an array `a`, left end at index `0`, right end at index `n - 1`.
- A **pair** is one box from the left side and its mirror box from the right side.
- Each pair is printed **once**, left badge first, from the outside in.
- If `n` is odd, the **middle student** has no partner and is printed **alone**, on the last line.

Before any logic, let's write the shape of the code we will fill in:

```cpp
void printPairs(const vector<int>& a) {
    int n = a.size();
    // print the pairs from the outside in
    // if n is odd, print the middle one alone
}
```

We don't know the loop yet. But we know the two jobs: the pairs, then maybe one lonely line.

### Questions about the line

- Can there be only one student? **Yes**, `n = 1`. Then there are no pairs and the student is printed alone.
- Can `n` be even? **Yes**. Then everyone has a partner and nothing is printed alone.
- Can two students have the same badge? **Yes**. We print badges; we never compare them.

### Questions about the output

- How many lines? **`n / 2` pair lines**, rounded down, plus **one** more line if `n` is odd.
- Inside a pair, which badge comes first? **The left one**.
- Can a pair be printed twice, once from each side? **No**. This is the trap.

> **Note:** Counting the lines of the output before you code is a strong sanity check. For `n = 9` we expect `4 + 1 = 5` lines; any other count means a bug.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first, written as indexes.

```text
n = 4:  (0, 3) (1, 2)
```

**Why this example?** It is the simplest even case. Every student has a partner, and the two middle students, boxes `1` and `2`, pair with each other.

```text
n = 5:  (0, 4) (1, 3) then 2 alone
```

**Why this example?** It is the smallest odd case that also has pairs. Box `2` is its own mirror, so it is printed alone.

```text
n = 1:  0 alone
```

**Why this example?** It is the edge case: zero pairs and one middle. A loop that never runs must still be followed by the middle line.

We will use the first sample (`n = 9`) for our hand run: it has four pairs and a middle student.

Some observations:

- In every pair the two indexes add up to `n - 1`: `0 + 4 = 4`, `1 + 3 = 4` when `n = 5`. So **the partner of box `i` is box `n - 1 - i`**.
- The left index goes up by `1` each time, and the right index goes down by `1`. They meet in the middle.
- There are **`n / 2` pairs** (rounded down). When `n` is odd, the box with index `n / 2` is the middle one.

### Brute force

The most direct idea: go through every student, find the partner, and print the pair only from the left student so that it appears once.

```python
for i in range(n):
    p = n - 1 - i
    if i < p:
        print(a[i], a[p])
    elif i == p:
        middle = a[i]
```

This is correct if we print `middle` after the loop. But it visits all `n` students, and half of the visits do nothing except skip a pair that was already printed. It also needs an extra check, `i < p`, that is easy to get wrong.

### Optimal

Let's use the observations. We know there are exactly `n / 2` pairs, so the loop runs exactly `n / 2` times. Then, separately, we handle the middle:

```python
def print_pairs(a):
    n = len(a)
    m = n // 2
    for i in range(m):
        j = n - 1 - i
        print(a[i], a[j])
    if n % 2 == 1:
        print(a[m])
```

Let's run it by hand on the first sample, starting from `i = 0`, with `n = 9`, so `m = 4`:

- `i = 0`: `j = 8`. Print `12 6`.
- `i = 1`: `j = 7`. Print `31 44`.
- `i = 2`: `j = 6`. Print `8 19`.
- `i = 3`: `j = 5`. Print `27 3`. The loop stops, because `i` would be `4 = m`.
- `9 % 2 = 1`, so `n` is odd. Print `a[4] = 50` alone.

That is 5 lines, the same as expected.

> **Note:** `m = n / 2` does two jobs here: it is the number of pairs, and when `n` is odd it is the index of the middle box. One small variable, used twice, keeps the code short and the two parts in agreement.

A wrong turn worth seeing: a common first try is to loop over all `n` students, "to be safe". On the first sample it prints the four right pairs, then `50 50`, and then goes on with `3 27`, `19 8`, `44 31` and `6 12`: the same pairs again, seen from the other side. **Lesson: when a loop works from both ends, it must stop in the middle.**

Two more wrong turns. Stopping after the pairs and forgetting the `if` loses the middle student whenever `n` is odd. Looping `(n + 1) / 2` times "to include the middle" prints the middle as a pair with itself, like `50 50`.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop run `n / 2` times? Yes, `i` from `0` to `n / 2 - 1`.
- Is the partner `n - 1 - i` and not `n - i`? Yes: for `i = 0` it must be the last box, `n - 1`.
- Is the middle printed **after** the loop and **only** when `n` is odd? Yes.
- Does `n = 1` work? The loop runs `0` times, and the middle `a[0]` is printed.

[[code-tabs]]

Notice how short this part is. The real work was in counting the pairs.

## Testing / Reflection

Let's watch the code on the first sample, pair by pair: `i` moves right, `j` moves left, and at the end the middle box is printed alone.

[[visual:pair-up-dry-run]]

### What is the time complexity?

The loop runs `n / 2` times and the middle check runs once, so `printPairs` is `O(n)`. Reading the input is `O(n)` too, so the time complexity is `O(n)` overall.

### What is the space complexity?

`O(1)` extra: just `i`, `j` and `m`. The input array is `O(n)`.

### Interesting observations

- The rule `i + j = n - 1` is the "mirror" rule. It appears again whenever you reverse an array, check a palindrome or swap the two ends.
- Two pointers walking toward each other meet after `n / 2` steps. If they land on the same box, `n` was odd.
- The brute force and the optimal print the same lines; the optimal simply knows when to stop.

### Common mistakes

- Forgetting the middle student when `n` is odd.
- Looping over all `n`, which prints every pair twice.
- Looping `(n + 1) / 2` times, which pairs the middle with itself.
- Using `n - i` as the partner, which reads `a[n]` for `i = 0`.

### Edge cases our tests check

`n = 1`, `n = 2`, `n = 3`, odd and even `n`, the two middle students of an even line, all badges equal, a mirror line where every pair is equal, the largest and smallest badges, and long lines of 50,000 and 49,999 students.

### Interview follow-ups

- "Print the sum of each pair instead." The same loop, printing `a[i] + a[j]`.
- "Reverse the array in place." The same pairs, but swap `a[i]` and `a[j]` instead of printing them.

**Reflection links a new idea to an old one: the reverse loop from `n - 1` down and the forward loop from `0` up are the same walk; pairing them meets in the middle after `n / 2` steps.**
