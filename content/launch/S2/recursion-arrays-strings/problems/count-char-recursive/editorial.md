## Problem

**For each word and letter `c`, print how many times `c` appears in the word (capital and small letters are different), using a recursive function `countFrom(s, i, c)` that checks `s[i]` and adds the count of the rest.**

```text
Input       Output
2           1
Appa a      2
Kiwi i
```

In `Appa` only the last letter is a small `a`; the capital `A` is a different stencil. In `Kiwi` the letter `i` is at index 1 and index 3.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any text problem, "does case matter?" is the first question. Here it does, and one `.lower()` in the wrong place gives wrong answers.

Let's break the statement into its **key parts**:

- We get `t` **lines**, each with a word and one letter `c`.
- For each line we print **one count**, which can be 0.
- `A` and `a` are **different**. We count only the exact letter. This is important.
- `countFrom(s, i, c)` counts in the part `s[i ..]`, recursively, with the word by reference.

Before any logic, let's write the shape of the code:

```cpp
int countFrom(const string& s, int i, char c) {
    // base case: nothing left
    // recursive case: 1 or 0 for s[i], plus the count of the rest
}
```

This is the array sum from the lesson with one change: instead of adding the value `a[i]`, we add 1 when `s[i]` matches and 0 when it does not.

### Questions about the words

- Can a word have one letter? **Yes.**
- Mixed case? **Yes.** `HelloWorld` is a normal word here.
- How long? **Up to 5000 letters**, so up to 5001 calls deep. All words together have at most `2·10^5` letters.
- Is `c` always a letter? **Yes**, `a` to `z` or `A` to `Z`.

### Questions about the output

- Can the count be 0? **Yes**, when `c` is not in the word. We print 0.
- Can it be the whole length? **Yes**, when every letter is `c`.

> **Note:** "Count `a`" and "count `a` or `A`" are two different problems. Read which one you have. The second needs a case conversion on **both** sides; the first must not have any.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
Z Z            ->  1
```

**Why this example?** One letter that matches. `countFrom(s, 0, c) = 1 + countFrom(s, 1, c) = 1 + 0`.

```text
BANANA a       ->  0
```

**Why this example?** The word is full of `A`, but `c` is small `a`, so the answer is 0. A case-blind count says 3.

```text
Appa a         ->  1
Kiwi i         ->  2
```

**Why this example?** In both words a match sits at the **last** index, so a base case that stops one letter early gives 0 and 1. `Appa` also has the capital `A` trap. We will use these two lines, the first sample, for our hand run.

Some observations:

- The count for `s[i ..]` is the count for `s[i]` alone (0 or 1) plus the count for `s[i + 1 ..]`.
- When `i == n`, the part is empty, and an empty part has 0 matches.
- Every letter is checked exactly once.

### Brute force

A loop, as in the characters chapter, or Python's built-in:

```python
answer = w.count(c)
```

This is correct, and `str.count` is case-sensitive, as we need. But it hides the idea. We want to build the count ourselves, one index per call.

### Optimal

We use the **leap of faith**. Suppose `countFrom(s, i + 1, c)` already returns the count for the rest. Then `countFrom(s, i, c)` only looks at one letter:

```python
def count_from(s, i, c):
    if i == len(s):
        return 0
    here = 1 if s[i] == c else 0
    return here + count_from(s, i + 1, c)
```

The **base case** is `i == n`: return 0. The **recursive case** turns the letter `s[i]` into 0 or 1 and adds the count of the rest. The comparison `s[i] == c` is exact, so `A` never matches `a`.

Let's run it by hand on `Appa` with `c = a`, starting from `i = 0`:

```text
countFrom(s, 0): s[0] = A, here = 0      returns 0 + 1 = 1
  countFrom(s, 1): s[1] = p, here = 0    returns 0 + 1 = 1
    countFrom(s, 2): s[2] = p, here = 0  returns 0 + 1 = 1
      countFrom(s, 3): s[3] = a, here = 1   returns 1 + 0 = 1
        countFrom(s, 4): base case       returns 0
```

So `Appa` gives 1. For `Kiwi` with `c = i`, `here` is `0, 1, 0, 1` on the way down, and the sums on the way back are `1, 1, 2, 2`. We print 2.

> **Note:** The match in `Appa` is found in the **deepest** frame that still has a letter, `countFrom(s, 3)`. Its 1 then travels up through three frames that each add 0. If the recursion stopped at index 3, that 1 would never exist.

A wrong turn worth seeing: a common first version uses the base case `if i == n - 1: return 0`, because "index `n - 1` is the last one". On `Appa` it returns 0: the only match is the letter it skips. **Lesson: "past the end" is `i == n`. A base case at `i == n - 1` must still look at `s[n - 1]`, and a 0 there throws that letter away.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the base case `i == n`, returning 0? Yes.
- Is the comparison exact, with no `tolower` or `.lower()`? Yes.
- Do we read the word and `c` as two separate tokens? Yes: `cin >> w >> c` in C++, two `next()` calls in Java.
- Is the word passed as `const string&` in C++? Yes, no copy per call.
- Is the depth safe? At most 5001 frames; Python sets its limit to 20000.

[[code-tabs]]

Notice how short this part is. The real work was in the base case and the exact comparison.

## Testing / Reflection

Let's watch the code on the first sample: each frame looks at one letter, and the base case starts the sums back up.

[[visual:count-char-recursive-dry-run]]

### What is the time complexity?

A word of length `n` makes `n + 1` calls, each `O(1)`. Over all lines that is `O(total length)`, at most about `2·10^5` calls, so the time complexity is linear.

### What is the space complexity?

Up to `n + 1` frames on the call stack for one word, so `O(n)`. The loop version needs `O(1)`.

### Interesting observations

- Counting is summing: each letter turns into a 0 or a 1, and we add them up. The shape is the same as `sumFrom` from the lesson.
- The work is split: the comparison happens on the way **down**, the addition on the way **back**.
- The base case returns 0 for an empty part, the same identity as for a sum.

### Common mistakes

- Base case at `i == n - 1` returning 0: the last letter is skipped.
- Comparing in lower case when the problem says case matters.
- Passing `s.substr(1)` each call: correct, but it copies the rest every time, `O(n²)`.
- Reading `c` with `getline` and getting a space or a newline instead of the letter.

### Edge cases our tests check

One-letter words, a word where every letter matches, a word of only the other case, a match only at the start or only at the end, a count of 0, words of 5000 letters, and 1000 one-letter words.

### Interview follow-ups

- "Count `c` in both cases." Compare `tolower(s[i]) == tolower(c)`, on both sides.
- "Return the index of the first `c`, or -1." The base case returns -1, and a match returns `i` at once without going deeper.

**Reflection links a new idea to an old one: the counting loop from the characters chapter adds 1 to a counter on each match; the recursion turns each letter into a 0 or 1 and lets the call stack do the adding.**
