## Problem

**We get two arrays `a` and `b` of the same length `n`. We must decide whether `b` is `a` rotated left by some `k`, and if yes, print the smallest such `k`, using a function `matchesAt(a, b, k)` that checks one `k` and a function `findRotation(a, b)` that tries them all.**

```text
Input              Output
2                  YES 2
6                  NO
4 7 4 9 2 7
4 9 2 7 4 7
4
1 2 3 4
1 3 2 4
```

In ride 1, turning `4 7 4 9 2 7` left by `2` gives `4 9 2 7 4 7`, and no smaller `k` works. In ride 2, `2` and `3` have changed places, and no turn of a wheel can do that.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Can values repeat?" sounds like a small question, but here it decides whether there can be several answers, and the problem asks for one of them.

Let's break the statement into its **key parts**:

- We get `t` **rides**, and each ride has its own `n`, `a` and `b`.
- "`b` is `a` rotated left by `k`" means **`b[i] = a[(i + k) % n]` for every `i`**. The box `i` of `b` holds the value that was `k` places further along in `a`, wrapping around at the end.
- `k` goes from `0` to `n - 1`. Rotating by `n` gives back `a`, the same as `k = 0`, so bigger `k` add nothing new.
- We print **`YES k` with the smallest `k`**, or **`NO`**. This is important: "a" `k` is not enough, it must be the smallest.

Before any logic, let's write the shape of the code we will fill in:

```cpp
bool matchesAt(const vector<int>& a, const vector<int>& b, int k) {
    // true if b[i] == a[(i + k) % n] for every i
}

int findRotation(const vector<int>& a, const vector<int>& b) {
    // try k = 0, 1, ..., n - 1; return the first k that matches, else -1
}
```

We don't know the loops yet. But the split is clear: one function answers a small yes/no question about **one** `k`, and the other asks that question again and again. Both only read the arrays, so they take them as `const&`.

### Questions about the arrays

- Are `a` and `b` always the same length? **Yes**, both have `n` values.
- Can `n` be `1`? **Yes**. Then the only `k` is `0`, and the answer is `YES 0` if the one sticker is the same, else `NO`.
- How long can they be? **Up to 2000.** And the sum of `n^2` over all rides is at most `4·10^6`.
- Can values repeat? **Yes**. Then `b` can be a rotation by several `k`, and we want the smallest.
- How big is a value? **From 1 to 10^6.** We only compare values, so an `int` is enough.

> **Note:** "The sum of `n^2` is at most `4·10^6`" is a strong hint from the problem setter. It says: an algorithm that does about `n^2` steps per ride is expected and fast enough. Constraints often tell you the complexity you are allowed.

### Questions about the output

- One line per ride: `YES k` (with a space) or `NO`.
- Is there always an answer? **No**. `NO` is a normal answer.
- If `a` and `b` are equal, the answer is `YES 0`, because `k = 0` is the smallest possible.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 4 7 4 9 2 7,  b = 4 9 2 7 4 7   ->  YES 2
```

**Why this example?** It has an answer, the answer is not `0` or `1`, and the value `4` appears twice, so `b[0] = 4` fits both `k = 0` and `k = 2`. It is the first ride of the first sample, and we will use it for our hand run.

```text
a = 1 2 3 4,  b = 1 3 2 4   ->  NO
```

**Why this example?** There is no answer. `b` has the same values as `a`, and it even starts with the same value, but two values swapped places. Any check that looks at only a few boxes may wrongly say `YES`.

```text
a = 5 8 5 8,  b = 8 5 8 5   ->  YES 1
```

**Why this example?** Two different `k` work: `1` and `3`. A loop that remembers the last match prints `3`. We need the first one.

```text
a = 6 6 6,  b = 6 6 6   ->  YES 0
```

**Why this example?** Every `k` works. The smallest is `0`. It is also the case where `a` and `b` are equal.

Some observations:

- If we fix `k`, checking it is easy: compare `b[i]` with `a[(i + k) % n]` for `i = 0, 1, ..., n - 1`.
- As soon as one box differs, this `k` is wrong, and we can stop checking it.
- There are only `n` possible `k`. So "try every `k`" is a finite plan.
- If we try `k` in the order `0, 1, 2, ...` and stop at the first one that works, that `k` is automatically the smallest.

### Brute force

The most direct idea: build each rotated array and compare it with `b` as a whole.

```python
for k in range(n):
    if a[k:] + a[:k] == b:
        answer = k
        break
```

`a[k:] + a[:k]` is the lesson's "rotate left by `k` into a new array". This is correct, and it gives the smallest `k` because of the `break`. But every try builds a whole new array of `n` values, even when `b[0]` already shows that this `k` is wrong. The time is `O(n^2)`, the same as our plan below, but with `n` copies per `k` and `O(n)` extra memory.

### Optimal

We do not need the rotated array at all. The lesson gave us a formula: rotating left by `k`, box `i` of the result holds `a[(i + k) % n]`. So we can compare **in place**, box by box, and stop at the first difference.

```python
def matches_at(a, b, k):
    n = len(a)
    for i in range(n):
        if b[i] != a[(i + k) % n]:
            return False
    return True
```

Then we try every `k` in order:

```python
def find_rotation(a, b):
    n = len(a)
    for k in range(n):
        if matches_at(a, b, k):
            return k
    return -1
```

The `return k` inside the loop is what makes the answer the **smallest**: the loop never even looks at bigger `k` once one works.

Let's run it by hand on ride 1: `a = 4 7 4 9 2 7`, `b = 4 9 2 7 4 7`, `n = 6`. We start from index `0`:

- `k = 0`: `i = 0`: `b[0] = 4`, `a[0] = 4`, equal. `i = 1`: `b[1] = 9`, `a[1] = 7`. Different, so `k = 0` fails.
- `k = 1`: `i = 0`: `b[0] = 4`, `a[(0 + 1) % 6] = a[1] = 7`. Different at once, so `k = 1` fails.
- `k = 2`: `i = 0`: `a[2] = 4`, equal. `i = 1`: `a[3] = 9`, equal. `i = 2`: `a[4] = 2`, equal. `i = 3`: `a[5] = 7`, equal. `i = 4`: `a[(4 + 2) % 6] = a[0] = 4`, equal, and here the `% n` wraps around. `i = 5`: `a[1] = 7`, equal. All `6` boxes match.

`findRotation` returns `2`, and we print `YES 2`.

Now ride 2: `a = 1 2 3 4`, `b = 1 3 2 4`, `n = 4`:

- `k = 0`: `b[0] = a[0] = 1`, but `b[1] = 3` and `a[1] = 2`. Fails.
- `k = 1`: `b[0] = 1`, `a[1] = 2`. Fails.
- `k = 2`: `b[0] = 1`, `a[2] = 3`. Fails.
- `k = 3`: `b[0] = 1`, `a[3] = 4`. Fails.

No `k` works, `findRotation` returns `-1`, and we print `NO`.

> **Note:** Notice how cheap most failed tries are. For `k = 1, 2, 3` in ride 2 we looked at one box only. The worst case is when many `k` match for a long stretch and fail late, as with `a = 1 1 1 ... 1 2`. That case is still at most `n^2` comparisons, which the constraints allow.

**Wrong turns worth seeing.** These are the three mistakes this problem is built to catch.

1. **Trying only `k = 0` and `k = 1`.** It is easy to think "the wheel turned a little" and test only small turns. Ride 1 needs `k = 2`, so this says `NO`. **Every** `k` from `0` to `n - 1` must be tried.
2. **Returning the largest `k`.** A loop like `for k ...: if matchesAt(...): answer = k` keeps going after a match and ends with the **last** `k` that works. On `5 8 5 8` and `8 5 8 5` it prints `YES 3` instead of `YES 1`, and on `6 6 6` it prints `YES 2` instead of `YES 0`. Stop at the first match, or loop from small to big and break.
3. **Comparing only the first box.** "Find `k` with `a[k] == b[0]`" looks like a smart shortcut. On ride 1 it finds `a[0] = 4 = b[0]` and prints `YES 0`, but `k = 0` fails at box `1`. On ride 2 it prints `YES 0` for a `b` that is no rotation at all. A first box that fits is only a **candidate**; the other `n - 1` boxes must be checked too.

**Lesson: when a problem asks for "the smallest `k` such that ...", try `k` in increasing order, check the whole condition for each `k`, and stop at the first one that passes.**

Let's recap what we found:

1. A rotation by `k` is the formula `b[i] = a[(i + k) % n]`, so one `k` is checked with one loop and no new array.
2. There are `n` values of `k`; trying them in order `0, 1, 2, ...` gives the smallest answer for free.
3. Stopping at the first differing box makes most failed tries short.

Before we write the final code, here is one more way to trust the plan: test it against the brute force. Make a small random `a` with values from `1` to `3`, so that repeats are common, pick a random `k`, build `b = a[k:] + a[:k]`, and sometimes change one value of `b`. Run both the brute force and `findRotation`, and compare the answers. The small values matter: with values up to `10^6`, two random arrays almost never repeat a pattern, and the tricky cases with several valid `k` would never show up. A few hundred such runs take less than a second and catch most slips in the index formula.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `matchesAt` use `(i + k) % n`, so the index wraps around and never reaches `n`? Yes.
- Does `matchesAt` return `false` as soon as one box differs, and `true` only after the loop? Yes.
- Does `findRotation` try **every** `k` from `0` to `n - 1`? Yes.
- Does it `return k` at the first match, so the answer is the smallest? Yes.
- Does it return `-1` only after all `k` fail? Yes, after the loop.
- Does `main` print `YES k` with a space, or `NO`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: every `k` that is tried, the box where it fails, and the `k` that matches.

[[visual:rotation-check-dry-run]]

### What is the time complexity?

`matchesAt` does at most `n` comparisons, and `findRotation` calls it at most `n` times, so one ride is `O(n^2)` in the worst case. Over all rides the work is at most the sum of `n^2`, which is at most `4·10^6` comparisons: fast in every language. On most inputs it is much faster, because a wrong `k` usually fails at the first few boxes.

### What is the space complexity?

`O(1)` extra: the indexes `k` and `i`. We never build a rotated copy. The arrays themselves take `O(n)`.

### Interesting observations

- The formula `(i + k) % n` lets us treat the array as a circle without moving anything. Reading in a circle is often cheaper than rotating.
- Trying candidates in increasing order and stopping at the first success is a pattern that gives "the smallest" answer without any extra work. You will see it again in many problems.
- If `b` is a rotation of `a`, both have the same values the same number of times. So if, for example, `a` has three `4`s and `b` has two, the answer is `NO` without trying any `k`. That check alone is not enough for `YES`, as ride 2 shows.
- When several `k` work, they are spaced evenly: in `5 8 5 8` the pattern `5 8` repeats every `2` boxes, so `k = 1` and `k = 3` both work. The smallest answer is always less than the length of the repeating block.

### Common mistakes

- Trying only some `k` (only `0` and `1`, or only up to `n / 2`).
- Remembering the last matching `k` instead of stopping at the first.
- Checking only `b[0]` against `a[k]`.
- Writing `a[i + k]` without `% n`, which reads past the end of `a` for big `i + k`.
- Printing `YES` without the `k`, or `Yes` instead of `YES`: the checker compares the text exactly.
- Rotating right instead of left: `a[(i - k + n) % n]` answers a different question and gives `n - k` instead of `k`.

### Edge cases our tests check

One cabin with the same and a different sticker, two cabins, `k = 0`, the largest `k = n - 1`, a reversed `b` that is not a rotation, one different sticker among equal ones, patterns that repeat so several `k` work, a `b` that starts like `a` but changes later, all stickers equal, the biggest sticker `1000000`, one ride with `n = 2000` where every `k` matches for a long stretch, and `10000` rides of one cabin.

### Interview follow-ups

- "Can you do it faster than `O(n^2)`?" Yes: `b` is a rotation of `a` exactly when `b` appears inside `a` written twice (`a + a`). With a fast pattern-search algorithm such as KMP, that takes `O(n)`. It is a later topic, but it is worth knowing it exists.
- "What about a right rotation?" Rotating right by `k` is rotating left by `(n - k) % n`, so the answer changes, but the check is the same.
- "Return every `k` that works." Do not stop at the first match; collect them all. It is still `O(n^2)`.

Related problems in our bank: `rotate-left-by-k` and `rotate-right-by-k` build a rotation, `rotate-huge-k` handles a giant `k` with `% n`, and this problem goes the other way: given the result, find the `k`.

**Reflection links a new idea to an old one: the rotation formula `a[(i + k) % n]` that built a rotated array in the lesson also lets us check a rotation, box by box, without building anything.**
