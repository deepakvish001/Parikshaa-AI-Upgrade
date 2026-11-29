## Problem

**We get a playlist of `n` song numbers and a number of hours `k`. Each hour the last song moves to the front. We must return a new array with the playlist after `k` hours, from a function `rotateRight(a, k)`, even when `k` is as big as 10^9.**

```text
Input                Output
6 8                  2 60 31 7 18 44
31 7 18 44 2 60
```

After 6 hours the playlist is back to the start, so 8 hours act like 2 hours: the last two songs, `2` and `60`, come to the front.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Each answer can change the loop, the data type or an edge case.

Let's break the statement into its **key parts**:

- One hour moves the last song to the front and every other song **one slot later**. That is a **rotate right by 1**.
- `k` hours is a **rotate right by `k`**.
- We must **return a new array**. `a` stays as it was; in C++ it is `const`.
- `k` can be far bigger than `n`.
- The **direction** matters. Left and right rotations look alike, and it is easy to write the wrong one.

Before any logic, let's write the shape of the code we will fill in:

```cpp
vector<int> rotateRight(const vector<int>& a, int k) {
    int n = a.size();
    vector<int> b(n);
    // send every song to its slot after k hours
    return b;
}
```

### Questions about the playlist

- Can it be empty? **No**. There is at least 1 song.
- How long can it be? **Up to 10^5.**
- Can a song appear twice? **Yes**. It moves like any other song.

### Questions about `k`

- Can `k` be 0? **Yes**. Then nothing moves.
- Can `k` be bigger than `n`? **Yes**, up to 10^9.
- Can `k` be an exact multiple of `n`? **Yes**. Then nothing moves either.

> **Note:** Two cases look different but give the same answer here: `k = 0` and `k = n`. A good solution needs no special case for either.

### Questions about the output

- One line, `n` numbers, single spaces. The harness prints the array we return.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 6, k = 8:  31 7 18 44 2 60  ->  2 60 31 7 18 44
```

**Why this example?** `k` is bigger than `n`, the songs are all different, and a left rotation by `2` would give `18 44 2 60 31 7`, which is clearly different. So this example catches a wrong direction.

```text
n = 5, k = 5:  3 6 9 12 15      ->  3 6 9 12 15
```

**Why this example?** `k` equals `n`, so the answer is the input. It shows why we reduce `k`.

```text
n = 4, k = 3:  7 7 7 7          ->  7 7 7 7
```

**Why this example?** Every song is the same. The order cannot be seen, but we can still check that every slot gets a song and none is left as `0`.

We will use the first example for our hand run.

Some observations:

- Rotating by `n` changes nothing, so only `k % n` matters.
- In one hour the song in slot `i` moves to slot `i + 1`, and the last one wraps to slot `0`.
- So in `k` hours the song in slot `i` moves to slot `i + k`, wrapping around. That is `(i + k) % n`.

### Brute force

The first idea: play the hours. One hour is: save the last song, shift every song one slot later **from the right end**, and put the saved song in slot `0`.

```python
for _ in range(k % n):
    last = a[n - 1]
    for i in range(n - 1, 0, -1):
        a[i] = a[i - 1]
    a[0] = last
```

The shift runs from the right so that no song is overwritten before it moves. This is correct, but `k % n` can be close to `n`, and with `n = 10^5` that is about 10^10 steps. **Too slow.**

### Optimal

We already know where each song ends up: slot `(i + k) % n`. So we walk over `a` once and **send** every song there in a new array:

```python
def rotate_right(a, k):
    n = len(a)
    b = [0] * n
    k = k % n
    for i in range(n):
        b[(i + k) % n] = a[i]
    return b
```

Let's run it by hand on `31 7 18 44 2 60`, where `n = 6` and `k = 8`, starting from index `0`:

- `k = 8 % 6 = 2`.
- `i = 0`: `31` goes to slot `2`.
- `i = 1`: `7` goes to slot `3`.
- `i = 2`: `18` goes to slot `4`.
- `i = 3`: `44` goes to slot `5`.
- `i = 4`: `(4 + 2) % 6 = 0`, so `2` goes to slot `0`.
- `i = 5`: `(5 + 2) % 6 = 1`, so `60` goes to slot `1`.

`b` is `2 60 31 7 18 44`. It matches.

A wrong turn worth seeing: it is tempting to write `b[i] = a[(i + k) % n]`, which looks almost the same. On our example it gives `18 44 2 60 31 7`. **But that is the wrong answer!** Box `i` now **takes** from `k` slots later, so every song moves towards the front: a left rotation. Another slip is "saving memory" by moving songs inside one array with `b[(i + k) % n] = b[i]`. The song at slot `2` is overwritten by `31` before it has moved, so it is lost. **Lesson: "send `a[i]` to `(i + k) % n`" and "take from `(i + k) % n`" are opposite rotations. Check the direction on one small example.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we reduce `k = k % n` first? Yes.
- Do we **write** to `b[(i + k) % n]` and **read** `a[i]`? Yes.
- Do we read only from `a` and write only to `b`? Yes, so nothing is overwritten.
- Does `k = 0` work with no special case? Yes, every song goes to its own slot.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: `k` shrinks, then each song is sent to its slot.

[[visual:rotate-right-dry-run]]

### What is the time complexity?

One `%` for `k` and one copy per song, so the time complexity is `O(n)`, however big `k` is.

### What is the space complexity?

`O(n)` extra for the new array `b`, which the task asks for.

### Interesting observations

- Right by `k` equals left by `n - k`, after the `% n`. Without the `% n` first, `n - k` can be negative.
- A copy keeps the reading side and the writing side apart, so the order of the loop does not matter.
- When we do shift inside one array, the direction of the loop matters: shift right **from the right end**.

### Common mistakes

- Swapping the two sides of `b[(i + k) % n] = a[i]`, which rotates left.
- Using `n - k` without reducing `k`: a negative shift, and Java throws on a negative index.
- Moving songs inside the same array, so some are overwritten.

### Edge cases our tests check

`k = 0`, `k = n`, `k = n - 1`, `k` between `n` and `2n`, `k = 10^9` with tiny `n`, every song equal, and playlists of `10^5` songs.

### Interview follow-ups

- "Do it in place." Reverse the whole array, then reverse the first `k` and the last `n - k` boxes.
- "Was the playlist rotated at all?" Compare `b` with `a`. They are the same when `k % n == 0`, but also for a repeating playlist such as `1 2 1 2` with `k = 2`, so comparing is safer than guessing.

**Reflection links a new idea to an old one: a right rotation is the left rotation seen from the other side, and the one thing to check is which side of the `=` the formula sits on.**
