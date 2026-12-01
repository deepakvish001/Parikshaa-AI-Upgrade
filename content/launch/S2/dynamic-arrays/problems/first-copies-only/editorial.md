## Problem

**Slips with token numbers come out of a box in order. Some tokens repeat. Write a function `firstCopies(v)` that returns a new list with the first copy of each token, in the order of the slips.**

```text
Input                Output
8                    4
4 9 4 1 9 9 2 4      4 9 1 2
```

The first slips of `4`, `9`, `1` and `2` come in that order. The later `4`s and `9`s are repeats, so they are dropped.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is about the range of the values, because it decides how big your helper array must be.

Let's break the statement into its **key parts**:

- We get `n` tokens in the order of the slips.
- We keep a token **the first time** we see it. This is important: the first copy, not the last one.
- The answer keeps the **order of the first slips**. We do not sort anything.
- We **return a new list** and print its size and its values.

Here is the shape of the function before any logic:

```cpp
vector<long long> firstCopies(const vector<long long>& v) {
    vector<long long> firsts;
    // add each token the first time it appears
    return firsts;
}
```

We don't know the body yet, but we know what goes in (all the slips) and what comes out (a new list, as long as the number of different tokens).

### Questions about the slips

- Can the box be empty? **No**, `n` is at least 1.
- Can a token repeat side by side, like `9 9`? **Yes.** And also far apart, like `4 9 4`.
- What is the range of a token? **1 to 10^6**, and 10^6 itself can appear.
- Can a token be 0 or negative? **No.**

> **Note:** "Up to 10^6" means 10^6 is allowed. An array for the values `0..10^6` needs `10^6 + 1` boxes. This small `+ 1` is the trap of the whole problem.

### Questions about the output

- How long is the answer? **Not known in advance**: between 1 and `n`. So it is a dynamic list.
- Is the answer ever empty? **No**, the first slip is always a first copy.

## Coming Up With The Solution

Let's look at a few examples first.

```text
4 9 4 1 9 9 2 4   ->   4 9 1 2
```

**Why this example?** It has repeats side by side (`9 9`) and far apart (`4 ... 4`), and the last slip is a repeat. It is small enough to keep in your head.

```text
1000000 1 1000000 1 1000000   ->   1000000 1
```

**Why this example?** It uses the biggest token. Any helper array that is one box too short breaks here.

```text
5 4 3 2 1   ->   5 4 3 2 1
```

**Why this example?** No token repeats, so the answer is a copy of the input. This checks that we do not drop anything by mistake.

We will use the first example for our hand run.

Some observations:

- For each slip we need only one fact: **is this token already in the answer?**
- Once a token is in the answer, it stays there. The fact never changes back.
- The tokens are small numbers (up to 10^6), so a token can be **an index** into an array.

### Brute force

The direct idea: for each slip, walk the answer so far and look for the token.

```python
firsts = []
for x in v:
    if x not in firsts:
        firsts.append(x)
```

This is correct. But `x not in firsts` walks the whole answer each time. With 100,000 different tokens, that is about `n * n / 2`, five billion steps. Far too slow.

### Optimal

Let's keep the yes/no fact in an array. `seen[x]` is `true` when token `x` is already in the answer. Since tokens go up to 10^6, `seen` has `10^6 + 1` boxes, all `false` at the start.

Hand run on `4 9 4 1 9 9 2 4`, from index 0:

- `i = 0`, `x = 4`. `seen[4]` is false: mark it, add 4. firsts = `4`.
- `i = 1`, `x = 9`. New: mark, add. firsts = `4 9`.
- `i = 2`, `x = 4`. `seen[4]` is true: skip.
- `i = 3`, `x = 1`. New. firsts = `4 9 1`.
- `i = 4` and `i = 5`, `x = 9`. Both skipped.
- `i = 6`, `x = 2`. New. firsts = `4 9 1 2`. `i = 7`, `x = 4`: skip.

```python
def first_copies(v):
    seen = [False] * (MAX_TOKEN + 1)
    firsts = []
    for i in range(len(v)):
        x = v[i]
        if seen[x]:
            continue
        seen[x] = True
        firsts.append(x)
    return firsts
```

A wrong turn worth seeing: `boolean[] seen = new boolean[1000000];` in Java. It looks right because "tokens go up to a million". But the boxes are numbered `0` to `999999`. The second sample asks for `seen[1000000]` and Java stops with `ArrayIndexOutOfBoundsException`. In C++, `vector<bool>` with `[]` does not check, so the program may print nonsense or crash. **Lesson: an array indexed by a value needs (largest value + 1) boxes.**

Another wrong turn is walking from the back. That finds each token's **last** slip, so `4 9 4 1 9 9 2 4` would give `1 9 2 4`. The statement asks for the first slip, so we walk from the front.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks:

- Does `seen` have `MAX_TOKEN + 1` boxes? Yes.
- Do we mark `seen[x]` **before** we move on, so the next copy is skipped? Yes.
- Do we walk from index 0 upwards? Yes, so the first copy wins.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each slip, the `seen` check, and the new list growing.

[[visual:first-copies-dry-run]]

### What is the time complexity?

Each slip costs one array lookup and at most one push, so the loop is `O(n)`. Making the `seen` array costs about 10^6 simple steps once, so the time complexity is `O(n + 10^6)`.

### What is the space complexity?

`O(10^6)` for `seen` and `O(n)` for the answer. A `vector<bool>` or `boolean[]` of a million boxes is about 1 MB at most, well inside the memory limit.

### Interesting observations

- A value can be an index. That turns "search the list" into "look at one box".
- The answer list and the `seen` array always agree: `x` is in `firsts` exactly when `seen[x]` is true.
- The brute force and the optimal give the same list; only the speed of the check differs.

### Common mistakes

- `seen` with only `10^6` boxes.
- Keeping the last copy by walking from the back.
- Dropping only repeats that are side by side, which misses `4 9 4`.
- Forgetting to set `seen[x]` after adding `x`.

### Edge cases our tests check

All tokens equal, all different, the biggest token 10^6 at the start and repeated, repeats side by side and far apart, and 100,000 slips.

### Interview follow-ups

- "What if tokens could be up to 10^18?" Then an array is too big; a hash set (`unordered_set`, `HashSet`) answers "seen?" instead.
- "Can you keep the last copy of each token, in the order of the last slips?" Walk from the back, then reverse the answer.

**Reflection links a new idea to an old one: the `seen` array is a frequency array that only cares about zero or not zero.**
