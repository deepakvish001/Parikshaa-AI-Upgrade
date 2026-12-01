## Problem

**A line of `n` people is a chain: `h` is at the front and `next[i]` is the person behind `i` (`0` = none). Given `k`, find the `k`-th person from the back in one walk with `O(1)` extra memory, and print that person's ticket, or `none` if the line has fewer than `k` people.**

```text
Input                       Output
2                           307
5 4 2                       none
307 115 482 260 93
3 5 0 2 1
3 2 5
11 22 33
0 3 1
```

The first line is `4 2 5 1 3`, with tickets `260 115 93 307 482`. Counting from the back, `482` is 1st and `307` is 2nd, so the answer is `307`. The second line has 3 people and `k = 5`, so the answer is `none`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** "From the back" is the hard part of a singly linked list: the links only go one way, from the front to the back. We cannot start at the back and count forward. The trick of this problem is to find a place near the back **without** knowing where the back is.

Let's break the statement into its **key parts**:

- Each line is a **chain of links**: `h` is the front person, `next[i]` is the person behind `i`.
- The `k`-th from the back is at place `n - k + 1` from the front. For `n = 5, k = 2` that is place 4.
- `k = 1` is the last person; `k = n` is the front person; `k > n` means `none`.
- `k` can be as large as `10^5`, much bigger than `n`.
- We walk **once**, without counting first, and keep only a few variables.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int kthFromEnd(const vector<int>& nxt, int head, int k) {
    // open a gap of k between two markers
    // move both until the front marker falls off the end
    // the back marker is the answer (or 0 if the gap could not open)
}
```

We don't know every line yet. But we know what goes in (the links, the front, and `k`) and what comes out (one person, or `0` for "none").

### Questions about the input

- Can `k` be bigger than `n`? **Yes.** Then the answer is `none`.
- Can `k` equal `n`? **Yes.** Then the answer is the front person, the head.
- Can the line have one person? **Yes.** Then only `k = 1` has an answer.
- Is the line stored as `1, 2, 3, …`? **Not always.** The chain decides the order.
- How big? **Up to `10^4` lines, at most `5 · 10^4` people in total, and `k ≤ 10^5`.**

### Questions about the output

- What do we print? A **ticket number**, or the word `none`, one per line.
- Can two answers be right? **No.** The place `n - k + 1` is fixed.

### Choosing what to store

The input gives an **array pool**: person `i` is node `i`, `ticket[i]` is its value and `nxt[i]` is its `next`, with `0` as null. Our two markers are indexes into the pool. With real nodes they are pointers or references, and `0` becomes `nullptr` or `null`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each line by ticket, in order, and mark the answer.

```text
260 115 93 [307] 482          k = 2  -> 307
```

**Why this example?** It is the plain case: `k` is inside the line. The answer is at place `5 - 2 + 1 = 4`. Note that the answer is not near the middle or the front; it is two from the end, and we only know that once we reach the end.

```text
[10] 20 30 40                 k = 4  -> 10
```

**Why this example?** Here `k` equals the length, so the answer is the **front** person. This is the case where an off-by-one in the "is the line too short?" check says `none` by mistake. Our first wrong solution fails exactly here.

```text
11 22 33                      k = 5  -> none
```

**Why this example?** `k` is bigger than the length. A loop that blindly moves a marker `k` times walks off the end and, with real nodes, reads `null.next`. We must notice that the line ran out and answer `none`.

We will use the first sample for the hand run. It has one normal case and one "too short" case, so it shows both ways the function can end.

Some observations:

- If we knew `n`, the answer would be `n - k` steps from the front. That is the two-pass way.
- The person `k`-th from the back has exactly `k - 1` people behind them. So if one marker is `k` places ahead of another, then when the front marker has just stepped **past** the last person, the back marker is on the answer.
- Keeping a fixed distance between two markers is easy: move them at the **same** speed.

### Brute force

The most direct idea copies the line into a list. Walk from `h`, append each ticket, and the answer is the element at index `n - k` (0-based) when `k ≤ n`.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
print(order[n - k] if k <= n else "none")
```

Check the index: `n = 5, k = 2` gives index `3`, which is place 4; `n = 4, k = 4` gives index `0`, the front. It is correct and it is the **checker** for small tests. It stores the whole line.

A second brute force needs no list: walk once to count `n`, answer `none` if `k > n`, and then walk `n - k` steps from the front. That is `O(1)` extra and correct, but it reads the line twice, and the counting walk is exactly where off-by-one bugs live, as we will see. The chapter's way does it in one walk.

### Optimal

Use two markers, `lead` and `trail`, at the **same** speed, with a gap of `k` between them.

**Step 1: open the gap.** Start `lead` on the front person and move it `k` times. Before each move, check that `lead` still stands on a person. If it is already `0`, the line has fewer than `k` people: return `0`.

```python
lead = head
for _ in range(k):
    if lead == 0:
        return 0
    lead = nxt[lead]
```

Look closely at where the check sits. It runs **before** each move, and it checks `lead`, not the person behind `lead`. When `k = n`, the `n`-th move takes `lead` from the last person to `0`, and that is allowed: after the loop, `lead` is `0` and the gap is open. Only when a move is still **owed** and `lead` is already `0` is the line too short.

**Step 2: walk together.** Start `trail` on the front person. Now `lead` is `k` places ahead. Move both, one step each, until `lead` is `0`.

```python
trail = head
while lead != 0:
    trail = nxt[trail]
    lead = nxt[lead]
return trail
```

**Why is `trail` the answer?** Number the places 1 to `n`, and call "one past the last person" place `n + 1`. After step 1, `lead` is at place `k + 1` and `trail` at place 1, so `lead` is `k` places ahead. Each round moves both by one, so the gap stays `k`. The loop stops when `lead` reaches place `n + 1`. Then `trail` is at place `n + 1 - k`, which is exactly `n - k + 1`, the `k`-th from the back.

When `k = n`, step 1 leaves `lead` at place `n + 1`, which is `0`, and the loop in step 2 never runs. `trail` stays on the front person, the right answer.

```python
def kth_from_end(nxt, head, k):
    lead = head
    for _ in range(k):
        if lead == 0:
            return 0
        lead = nxt[lead]
    trail = head
    while lead != 0:
        trail = nxt[trail]
        lead = nxt[lead]
    return trail
```

Let's run the first sample by hand. The first line is `4 2 5 1 3`: `nxt[4] = 2`, `nxt[2] = 5`, `nxt[5] = 1`, `nxt[1] = 3`, `nxt[3] = 0`, and `k = 2`.

```text
line 1: 4 2 5 1 3, k = 2
phase  move  lead  trail
gap    1     2     -
gap    2     5     -
walk   1     1     2
walk   2     3     5
walk   3     0     1      -> lead is 0: trail = 1, ticket 307
```

The second line is `2 3 1` with `k = 5`.

```text
line 2: 2 3 1, k = 5
phase  move  lead  check before the move
gap    1     3     lead = 2 is a person
gap    2     1     lead = 3 is a person
gap    3     0     lead = 1 is a person
gap    4     -     lead = 0: too short   -> none
```

Both match. In line 2 the third move put `lead` on `0`, which alone would be fine if `k` were 3. But a fourth move was still owed, and there was nobody to move to.

Now the second sample. Line `1 2 3 4` with `k = 1`: `lead` moves once, to `2`; then both walk until `lead` is `0`, and `trail` ends on `4`, ticket `40`. Same line with `k = 4`: `lead` moves 4 times and ends on `0`; step 2 does not run; `trail` is the head, ticket `10`. One person with `k = 2`: the first move takes `lead` to `0`, the second move finds `lead == 0`, and the answer is `none`.

> **Note:** The loop in step 1 runs at most `n + 1` times, not `k` times, because it returns as soon as `lead` is `0`. With `k = 10^5` and `n = 3`, it stops after 4 checks. So the whole function is `O(n)` no matter how large `k` is.

Why is this always right? Two facts hold. **"After `j` moves of step 1, `lead` is at place `j + 1` (with place `n + 1` meaning `0`)."** So the gap opens fully exactly when `k ≤ n`, and step 1 returns `0` exactly when `k > n`. Then **"during step 2, `lead` is always `k` places ahead of `trail`."** That gives place `n - k + 1` when `lead` reaches place `n + 1`.

Now three wrong turns worth seeing.

**Wrong turn 1: checking the next person instead of `lead`.**

```python
for _ in range(k):
    if nxt[lead] == 0:
        return 0
    lead = nxt[lead]
```

This looks careful, but it asks "is there someone **behind** `lead`?" before every move. When `k = n`, the last move starts on the last person, who has nobody behind him, so the check says "too short". The answer `10` on the second sample becomes `none`. **Lesson: when the walk is allowed to end on null, check the marker itself, not its `next`.**

**Wrong turn 2: no check at all.**

```java
for (int i = 0; i < k; i++) lead = lead.next;
```

When `k > n`, `lead` becomes `null` after `n` moves, and the next `lead.next` throws a `NullPointerException`. On the first sample it crashes on the second line. **Lesson: a loop that runs `k` times on a list of unknown length needs a null check inside it.**

**Wrong turn 3: the two-pass walk with a shifted counter.**

```cpp
for (int i = 1; i < len - k; i++) cur = nxt[cur];
```

The answer needs `len - k` steps from the front. A loop from `1` while `i < len - k` makes only `len - k - 1` steps. On the first line (`len = 5, k = 2`) it makes 2 steps instead of 3 and prints `93`, the 3rd from the back. It is right only when `k = len`, where both make 0 steps. **Lesson: count the steps of a loop on a tiny case. "From 0 while `i < m`" and "from 1 while `i < m`" differ by one.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `lead` start on `head`? Yes.
- Is the "too short" check `lead == 0`, and does it run before each of the `k` moves? Yes.
- Does `trail` start on `head` only after the gap is open? Yes.
- Does step 2 stop when `lead` is `0`, not when `nxt[lead]` is `0`? Yes.
- Does the caller print `none` for `0`, and the ticket otherwise? Yes.

[[code-tabs]]

All five versions read `n`, `h` and `k` from the first line of each case. `k` fits easily in an `int`.

## Testing / Reflection

Let's watch the code on the first sample: the first frames open the gap, the next ones walk both markers, and the last frame of each line shows the answer or the "too short" exit.

[[visual:raffle-gap-dry-run]]

### What is the time complexity?

Step 1 makes at most `min(k, n)` moves and at most `n + 1` checks. Step 2 moves `lead` from place `k + 1` to place `n + 1`, so `n - k` rounds. Together that is at most about `n + 1` steps of constant work. So the time complexity is `O(n)` per line, and `O(sum of n)`, at most `5 · 10^4`, for the whole input, even with `k` as large as `10^5`.

### What is the space complexity?

Apart from the input arrays we keep two markers, `lead` and `trail`. That is `O(1)` extra space.

### Interesting observations

- Counted in link reads, the gap method and the two-pass method both read about `n + (n - k)` links. The gap method is not faster in big-O terms. It is asked because it keeps two markers in step, and because it needs only one pass, which matters when the list is a stream you can read once.
- In the gap method, `lead` reaches the end first, so the "is the line long enough?" question is answered during the first `k` moves, for free.
- The same gap idea, started from a dummy and stopped one step earlier, gives the person **in front of** the `k`-th from the back. That is what you need to remove that person, and it is the next problem.
- The middle of a list is "the `n / 2`-th from the back" for even `n`. But the gap method needs `k` in advance, and `n` is unknown, so for the middle we use two speeds instead of two starting places.
- The answer depends only on the **order** of the line, never on the person numbers. Our tests store the same line in order, in reverse and shuffled, and the answer must not change with the storage.
- With real nodes, the C++ version is `for (int i = 0; i < k; i++) { if (!lead) return nullptr; lead = lead->next; }`. The `!lead` test is the same `lead == 0`.

### Common mistakes

- No null check while opening the gap, so `k > n` crashes.
- Checking `nxt[lead]` instead of `lead`, so `k = n` gives `none`.
- Opening a gap of `k - 1` or `k + 1` and getting the neighbour of the answer.
- Stopping step 2 when `nxt[lead]` is `0` (one round too early), which gives the `(k + 1)`-th from the back.
- In the two-pass way, walking `len - k - 1` or `len - k + 1` steps.
- Printing `0` or an empty line instead of `none`.

### Testing against the brute force

The list brute force is a perfect partner for a stress test. For each random line, try every `k` from 1 to `n + 2`. The `k = n` case catches the `nxt[lead]` check, `k = n + 1` catches the missing null check, and any `k` between 1 and `n - 1` catches a shifted gap. Our `anti` tests have `10^4` short lines with `k = n`, `10^4` with `k > n`, and `5000` with `k` inside.

There is one more trap that only a timing test shows. In the array pool `nxt[0]` is `0`, so a step 1 that forgets to **return** when `lead` is `0` does not crash: it just keeps moving from `0` to `0`. With `k = 10^5` on `10^4` tiny lines, that is about `10^9` useless rounds: a Python program runs out of time, and even C++ comes close to the limit. Our last `anti` test has that shape, with `k` up to `10^5`. Returning the moment `lead` is `0` makes it cost nothing.

### Edge cases our tests check

One person with `k = 1` and with `k = 2`, two people stored in reverse, `k = n`, `k = n + 1` and `k = n - 1` on the same shuffled line, every `k` from 1 to 4 on a line of 3, repeated tickets, `k = 10^5` on a tiny line, and single lines of `5 · 10^4` people with `k = n` and `k = 1`.

### Interview follow-ups

- "Remove the `k`-th node from the end." Start both markers on a dummy and move until `lead.next` is null; then `trail` is in front of the target. That is the next problem.
- "Return the `k`-th from the end for many different `k` on the same list." Then one pass to copy the list into an array is better: each query is `O(1)` afterwards.
- "Print the last `k` people, in order." Use the same gap: when `lead` is `0`, walk `trail` to the end and print as you go. It is still one pass plus `k` steps.
- "Do it in a doubly linked list." Then walk backward from the tail `k - 1` steps; the gap trick is for lists with one-way links.

**Reflection: two markers at the same speed with a fixed gap of `k` turn "from the back" into "from the front"; check the marker itself before each move, so that `k = n` works and `k > n` gives `none`.**
