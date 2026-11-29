## Problem

**`n` students stand in a canteen queue. At each of `k` bell rings, the student at the front walks to the back. Print the queue after `k` rings.**

```
Input:
5 2
11 22 33 44 55

Output:
33 44 55 11 22
```

Ring 1 sends 11 to the back: `22 33 44 55 11`. Ring 2 sends 22 to the back: `33 44 55 11 22`.

## Understand The Problem

Let's not jump to code. Let's read the problem slowly and ask questions first.

> **Note:** In an interview, always ask "how large is k compared to n?" Here `k` can be far bigger than the queue itself, and that one fact decides the solution.

Break the statement into parts:

- **The front student goes to the back.** Everyone else moves up 1 place. Nobody leaves and nobody joins.
- **This happens `k` times.** `k` can be 0, and it can be 10^18.
- **Print the final order**, front to back, on one line.

The shape of the solution, before we know it:

```
final_queue(a, k) -> the queue after k rings
```

### Questions about the input

- How many students? **1 to 10^5.**
- How large can `k` be? **Up to 10^18.** It does not fit in a 32-bit `int`, which stops at 2147483647. It fits in `long long` (C++) and `long` (Java).
- Can `k` be 0? **Yes.** Then the queue does not change.

### Questions about the output

- What is printed? The same `n` token numbers, in a new order.
- Can the answer be printed without moving anyone? Let's find out.

## Coming Up With The Solution

Let's ring the bell by hand.

**Example 1:** `1 2 3 4`, ring 4 times.

- Ring 1: `2 3 4 1`
- Ring 2: `3 4 1 2`
- Ring 3: `4 1 2 3`
- Ring 4: `1 2 3 4`

**Why this example?** After exactly `n = 4` rings, the queue is back where it started. That is the key fact of this problem.

**Example 2:** `1 2 3 4`, ring 5 times. 4 rings undo themselves, so 5 rings are the same as 1 ring: `2 3 4 1`.

**Why this example?** It shows that only the remainder matters. `k` rings are the same as `k mod n` rings.

**Example 3:** `7 8 9`, ring 10^18 times. 10^18 divided by 3 leaves remainder 1, so this is 1 ring: `8 9 7`.

**Why this example?** It shows that `k` can be too big to even loop over, but its remainder is small.

So let `r = k mod n`. Now `0 ≤ r < n`. After `r` rings, the first `r` students have gone to the back, in their old order. The queue now starts with the student who was at position `r`:

```
a[r], a[r+1], ..., a[n-1], a[0], a[1], ..., a[r-1]
```

There is a neat way to write this. Place `j` of the answer (counting from 0) holds `a[(r + j) mod n]`. For `j` from 0 up, `r + j` walks along the array, and the `mod n` wraps it back to 0 when it passes the end. In sample 1, `r = 2` and `n = 5`, so the places read `a[2], a[3], a[4], a[0], a[1]` = `33 44 55 11 22`.

### Brute force

Do exactly what the story says:

```
repeat k times:
    front = remove the first element
    add front at the end
```

Two problems hide in this short code.

First, `k` itself. Even if one ring took a single step, 10^18 steps is far beyond the 10^8 or so a computer does in a second.

Second, the cost of one ring. In C++, `vector.erase(v.begin())` removes the first element by shifting every other element 1 place left: that is `n − 1` moves. Java's `ArrayList.remove(0)` does the same. So one ring is O(n), not O(1).

> **Note:** Removing from the **front** of an array-based list is O(n). Removing from the **back** is O(1). If you need a real queue, use `std::deque` (C++) or `ArrayDeque` (Java), where both ends are O(1).

A better version takes `r = k mod n` first and then rings `r` times. Now there are fewer than `n` rings. But with `erase` or `remove(0)` each ring still costs O(n), so the worst case is about `n · n / 2` element moves: 5 · 10^9 for `n = 10^5`. Memory moves are fast, so in our tests this took about 1 second in Java. It may scrape through today, but it is O(n²): if `n` grew 10 times, it would be 100 times slower.

A tempting shortcut is to rotate the other way and write `a[n − r:] + a[:n − r]`, which moves students from the back to the front. **But this gives the wrong answer!** For sample 1 it prints `44 55 11 22 33`. Always check your formula on a small example by hand.

### Optimal

No moving at all. Compute `r = k mod n`, then build the answer in one pass:

```
r = k mod n
for j in 0 .. n-1:
    output a[(r + j) mod n]
```

That is `n` steps: O(n), whatever `k` is.

The types need care:

- **C++:** read `k` as `long long`. `k % n` is then a 64-bit remainder, and it is less than `n`, so it fits in `int` afterwards.
- **Java:** read `k` as `long`, with `Long.parseLong` or a hand-written reader. `Integer.parseInt` throws an exception for 10^18. Watch out: `StreamTokenizer` turns every number into a `double`, and a `double` cannot hold 10^18 + 1 exactly, so it gives the wrong remainder.
- **JavaScript:** 10^18 is above 2^53, so use `BigInt(k) % BigInt(n)`.

## Writing The Solution

Sanity checks before the code:

- Is `k` read into a 64-bit type (`long long`, `long`, `BigInt`)?
- Is the remainder `r = k mod n` taken before anything else?
- Does place `j` read `a[(r + j) mod n]`, so that the queue moves front to back?
- Is the output built once, with single spaces, and printed once?

[[code-tabs]]

## Testing / Reflection

Let's run the code on the first sample, `n = 5` and `k = 2`.

[[visual:canteen-dry-run]]

**Time complexity:** O(n) to read the queue and O(n) to print it. `k` only costs one remainder.

**Space complexity:** O(n) for the queue and the output line.

Interesting observations:

- **Repetition hides a remainder.** When a process comes back to the start after `n` steps, only `k mod n` steps matter. Clocks, days of the week and circular queues all work this way.
- **Data structures have hidden prices.** `erase(begin())` looks like 1 step but is `n − 1` moves.
- **Index arithmetic beats moving data.** Instead of moving people, we changed where we start reading.

Common mistakes:

- Simulating all `k` rings (Time Limit Exceeded).
- Reading `k` into an `int` (a crash in Java, garbage in C++).
- Rotating in the wrong direction.

Related problems in this chapter: `loop-shape-counter` (counting work before you code) and `running-best-score` (another one-pass answer instead of repeated work).

Interview follow-ups:

- What if the student at the **back** went to the front each time? Use `a[(j − r) mod n]`, that is `a[(j + n − r) mod n]`.
- What if you must rotate the array in place with O(1) extra memory? Reverse the first `r` elements, reverse the rest, then reverse the whole array.

**Revision card:** `r = k mod n`; answer `a[(r + j) mod n]`; never `erase(begin())` in a loop; `k` is 64-bit.

**When a process repeats every n steps, divide first and walk later.**
