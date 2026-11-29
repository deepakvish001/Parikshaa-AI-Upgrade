## Problem

**An LED board shows `n` bus stop names in a row. Each tick, the first name moves to the end. The operator runs `m` test runs, the i-th one lasting `k_i` ticks, where `k_i` can be as large as 10^18. Print the board after all the runs.**

```
Input:
5 2
asha bilal chetan divya esha
3 4

Output:
chetan divya esha asha bilal
```

The 2 runs together last 3 + 4 = 7 ticks. After 5 ticks every name is back where it started, so only 7 − 5 = 2 ticks change anything: asha and bilal move to the end.

## Understand The Problem

Let's read slowly and ask questions before we write anything.

> **Note:** In an interview, always compare the sizes. Here `n` is at most 10^5, but one `k` can be 10^18. When a count is far bigger than the thing it acts on, look for a repeat.

Break the statement into parts:

- **One tick moves the front name to the back.** Nobody leaves, nobody joins, and the order of the others does not change.
- **The runs follow each other.** Run 2 starts from the board that run 1 left.
- **Print the final board**, first name to last, on one line.

The shape of the solution:

```
names + many tick counts -> the same names, turned by some amount
```

### Questions about the input

- How many names? **1 to 10^5**, each of 1 to 6 lowercase letters.
- How many runs? **1 to 10^4.**
- How long is a run? **0 to 10^18 ticks.** This does not fit in a 32-bit `int`; it needs `long long` in C++ and `long` in Java.

### Questions about the output

- What do we print? **All `n` names**, separated by single spaces, on one line.

## Coming Up With The Solution

Let's try a few boards by hand.

**Example 1:** 5 names, runs of 3 and 4 ticks → `chetan divya esha asha bilal`.

**Why this example?** The total, 7, is more than `n` = 5. It shows that after `n` ticks the board is back to the start.

**Example 2:** `om ravi sita`, runs of 10^18 and 2 ticks → `om ravi sita`.

**Why this example?** One run is enormous. 10^18 leaves remainder 1 when divided by 3, and 1 + 2 = 3 is again a full circle, so nothing changes. A program that cannot hold 10^18 gets this wrong.

**Example 3:** `zoya` alone, runs of 0, 5 and 10^18 ticks → `zoya`.

**Why this example?** With 1 name every tick moves zoya to the end, which is also the front. Any shift mod 1 is 0. It also has a run of 0 ticks.

Observations:

- After exactly `n` ticks every name is back in its place. So `n` ticks can always be thrown away.
- So a run of `k` ticks acts like `k mod n` ticks.
- And the runs just add up: the board only needs `shift = (k_1 + k_2 + … + k_m) mod n` ticks in total.

### Brute force

Follow the story: for every run, move the front name to the back, one tick at a time.

```
for each run k:
    repeat k times:
        line.push_back(line.front()); line.pop_front()
print line
```

This is correct, and with a deque each tick is O(1). But the number of ticks is the sum of all `k`, up to 10^4 · 10^18. Even a single run of 10^18 ticks would take more than 30 years.

### Optimal

Do the throwing away first. Keep `shift` and, for each run, set `shift = (shift + k mod n) mod n`. Now `shift` is always below `n`, so it never grows past 10^5. Then make `shift` real moves on a deque.

Why a deque? Each move takes a name from the **front** and puts it at the **back**:

- **C++ `deque<string>`:** `front()`, `pop_front()` and `push_back()` are all O(1). A `vector` would need `erase(begin())`, which shifts every other name: O(n) per move.
- **Java `ArrayDeque<String>`:** `pollFirst()` and `addLast()` are O(1). It is a ring buffer inside, so it never shifts names. `ArrayList.remove(0)` would shift them all.

```
shift = 0
for each run k:
    shift = (shift + k % n) % n
repeat shift times:
    moved = line.front(); line.pop_front(); line.push_back(moved)
print line
```

The C reference shows a third way with no moves at all: after `shift` ticks the board starts at index `shift`, so print `names[(shift + i) % n]` for i from 0 to n − 1.

> **Note:** Take `k % n` before you add. Then `shift + k % n` is below 2 · 10^5, and the sum can never overflow, however many runs there are.

Now the tempting wrong turn. The answer `shift` is below 10^5, so it feels safe to write `int k` and `int shift`. **But this gives the wrong answer!** In C++, `cin >> k` into an `int` cannot read 1000000000000000000. The read fails, `k` is not the real value, and every number after it is lost as well. The board comes out turned by the wrong amount. The number you read must fit in its type, even when the result is small.

> **Note:** In Java, do not read `k` with `StreamTokenizer`. Its `nval` is a `double`, and a `double` cannot hold every integer above 2^53. Use `Long.parseLong` on the token. In JavaScript the same limit applies to `Number`, so the reference reads `k` as a `BigInt`.

## Writing The Solution

Sanity checks first:

- Is `k` read as a 64-bit integer: `long long`, `long`, or `BigInt`?
- Is `k % n` taken before the addition?
- Are the moves done on a deque (or by index), not with `erase(begin())` or `remove(0)`?
- Is the board built in one string and printed once?

[[code-tabs]]

C++ uses `deque<string>` and reads with `cin` after turning off sync. Java uses `BufferedReader` with `StringTokenizer` and `Long.parseLong`. Python uses `collections.deque` with `popleft()` and `append()`. C and JavaScript use index arithmetic instead of moves.

## Testing / Reflection

Let's run the code on 4 names, `asha bilal chetan divya`, with runs of 5 and 1000000000000000002 ticks. The first run gives shift 1, the second adds 2, so 3 names move.

[[visual:rotate-dry-run]]

**Time complexity:** O(n + m): one pass over the runs, then at most n − 1 moves. The brute force was O(sum of all k).

**Space complexity:** O(n) for the deque of names.

Interesting observations:

- **Repeats shrink huge counts.** Anything that comes back to the start after `n` steps only needs `k mod n` steps.
- **Front out, back in means deque.** A vector or ArrayList is fast only at its end.
- **Input size is not answer size.** The answer fits in an `int`, but the input does not.

Common mistakes:

- Simulating every tick, which never finishes for k = 10^18.
- Reading `k` into an `int`, or through a `double`.
- Using `vector::erase(begin())` or `ArrayList.remove(0)`, which costs O(n) per move.

Related problems in this chapter: `last-item-tracker` (a list used only at its end) and `josephus-with-deque` (a deque turned again and again, with people leaving the circle).

Interview follow-ups:

- **What if some runs move the last name to the front instead?** Count those runs as negative ticks, and fix the sign at the end with `((shift % n) + n) % n`.
- **What if we must answer "who is at the front?" after every run?** Print `names[shift]` after each run; no moves are needed at all.

**Revision card:** a turn by `k` is a turn by `k mod n`; sum the runs mod n, read `k` as 64-bit, and move names on a `deque`/`ArrayDeque` (or print from index `shift`).

**Shrink the count first, and the deque does the rest.**
