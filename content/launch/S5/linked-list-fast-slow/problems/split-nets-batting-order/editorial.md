## Problem

**A batting order of `n` players is a chain: `h` opens and `next[i]` is the player after `i` (`0` = none). Cut it into two halves, the first half taking `(n + 1) / 2` players, in one walk with `O(1)` extra memory, and print both halves.**

```text
Input                       Output
2                           55 22 77 11
7 5                         66 33 44
11 22 33 44 55 66 77        24 8
6 7 4 0 2 3 1               32 16
4 3
8 16 24 32
4 0 1 2
```

The first team bats `5 2 7 1 6 3 4`, with numbers `55 22 77 11 66 33 44`. Seven players split 4 and 3, so net 1 gets `55 22 77 11`. The second team bats `3 1 4 2`, with numbers `24 8 32 16`, and splits 2 and 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** "Split a list into halves" is a building block more than a problem of its own. Merge sort on a linked list starts with it, the palindrome check starts with it, and so does "reorder the list from both ends". Each of them needs the same two answers: where does the first half end, and is the second half cut off cleanly?

Let's break the statement into its **key parts**:

- Each batting order is a **chain of links**: `h` opens, `next[i]` is the player after `i`.
- The first half is the first `(n + 1) / 2` players. For odd `n` it has the extra player.
- The last player of the first half is at place `(n + 1) / 2`: the **first** middle.
- We **cut**: that player's `next` becomes `0`, and the second half starts at his old `next`.
- One walk, no counting first, `O(1)` extra memory.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int splitHalves(vector<int>& nxt, int head) {
    // find the last player of the first half
    // remember who comes after him, then cut
    // return the first player of the second half (or 0)
}
```

We don't know every line yet. But we know what goes in (the links and the opener) and what comes out (the head of the second half). The first half still starts at `head`.

### Questions about the input

- Can a team have one player? **Yes.** He goes to net 1, and net 2 is `empty`.
- Can a team have two players? **Yes.** They split 1 and 1.
- Is the order stored as `1, 2, 3, …`? **Not always.** The chain decides the order.
- Can registration numbers repeat? **Yes.** We move players, not numbers.
- How big? **Up to `10^4` teams, with at most `5 · 10^4` players in total.**

### Questions about the output

- What do we print? **Two lines per team**: the first half, then the second half or `empty`.
- Can two answers be right? **No.** The sizes `(n + 1) / 2` and `n / 2` are fixed.

### Choosing what to store

The input gives an **array pool**: player `i` is node `i`, `reg[i]` is its value and `nxt[i]` is its `next`, with `0` as null. No dummy is needed here, because the first half always keeps `h` as its first player.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each order by number and put a bar where the cut goes.

```text
55 22 77 11 | 66 33 44        n = 7: 4 and 3
```

**Why this example?** It is the odd case. The first half ends at place 4, which is the only middle. Any method that finds "the middle" finds the right player here.

```text
24 8 | 32 16                  n = 4: 2 and 2
```

**Why this example?** It is the even case, where there are two middles, places 2 and 3. The first half ends at place 2, the **first** middle. A method tuned for the second middle (like our very first problem in this chapter) cuts after place 3 and gives 3 and 1.

```text
9 | (empty)                   n = 1: 1 and 0
```

**Why this example?** The second half is empty. The cut sets the only player's `next` to `0`, which it already was, and the function returns `0`. We must still print `empty` on the second line.

We will use the first sample for the hand run. It has one odd and one even team, and the player numbers are shuffled.

Some observations:

- The place where the first half ends is `(n + 1) / 2`, which is exactly the first middle we met in the lesson.
- To cut, we must **stand on** the last player of the first half, because the link we change is his.
- So the marker we need is the first middle, not the second, and we do not need the node before it.

### Brute force

The most direct idea copies the order into a list and slices it.

```python
order = []
cur = head
while cur != 0:
    order.append(val[cur])
    cur = nxt[cur]
m = (n + 1) // 2
print(" ".join(map(str, order[:m])))
print(" ".join(map(str, order[m:])) if order[m:] else "empty")
```

For `n = 7`, `m = 4`; for `n = 4`, `m = 2`; for `n = 1`, `m = 1` and the second slice is empty. It is correct and it is the **checker** for small tests. But it does not split the list; it copies it. When the halves are needed as real lists (as in merge sort), the copy costs `O(n)` memory at every level.

A two-pass version counts `n`, walks `(n + 1) / 2 - 1` steps from the head to the last player of the first half, and cuts there. That is `O(1)` extra and correct, but it reads the list twice and needs exactly the rounding that our third wrong solution gets wrong.

### Optimal

Use the **first-middle** loop. `slow` and `fast` start on the opener, and each round `slow` moves one player and `fast` moves two, while the two players after `fast` both exist:

```python
slow = head
fast = head
while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
    slow = nxt[slow]
    fast = nxt[nxt[fast]]
```

`fast` is never `0` here: it starts on a real player and jumps only onto a player that exists. So the checks are `fast.next` and then `fast.next.next`, from near to far.

**Where does `slow` stop?** After `r` rounds, `slow` is at place `1 + r` and `fast` at place `1 + 2r`. The loop goes on while places `2 + 2r` and `3 + 2r` exist, that is, while `3 + 2r ≤ n`. It stops at `r = (n - 1) / 2`, so `slow` is at place `1 + (n - 1) / 2`, which is `(n + 1) / 2`. That is the last player of the first half for every `n`:

```text
n   slow stops at place   halves
1   1                     1 + 0
2   1                     1 + 1
3   2                     2 + 1
4   2                     2 + 2
5   3                     3 + 2
6   3                     3 + 3
7   4                     4 + 3
```

Then the cut, in this order:

```python
second = nxt[slow]
nxt[slow] = 0
return second
```

The order matters. If we set `nxt[slow] = 0` first, we lose the only link to the second half.

There is a second common way to write the same stop. Start `fast` one player **ahead**, on `nxt[head]`, and use the other loop condition, `fast != 0 and nxt[fast] != 0`. Then `fast` is at place `2 + 2r`, and the loop goes on while places `2 + 2r` and `3 + 2r` exist, which is the same test `3 + 2r ≤ n` as before. So `slow` stops at the same place, `(n + 1) / 2`. Both versions are fine. Pick one, learn its table, and do not mix the start of one with the condition of the other: that is how the off-by-one bugs of this chapter are born.

```python
def split_halves(nxt, head):
    slow = head
    fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    second = nxt[slow]
    nxt[slow] = 0
    return second
```

Let's run the first sample by hand. Team 1 bats `5 2 7 1 6 3 4`: `nxt[5] = 2`, `nxt[2] = 7`, `nxt[7] = 1`, `nxt[1] = 6`, `nxt[6] = 3`, `nxt[3] = 4`, `nxt[4] = 0`.

```text
team 1: 5 2 7 1 6 3 4
round  slow  fast  nxt[fast]  nxt[nxt[fast]]  go on?
start  5     5     2          7               yes
1      2     7     1          6               yes
2      7     6     3          4               yes
3      1     4     0          -               no
second = nxt[1] = 6;  nxt[1] = 0
net 1: 5 2 7 1 -> 55 22 77 11      net 2: 6 3 4 -> 66 33 44
```

Team 2 bats `3 1 4 2`: `nxt[3] = 1`, `nxt[1] = 4`, `nxt[4] = 2`, `nxt[2] = 0`.

```text
team 2: 3 1 4 2
round  slow  fast  nxt[fast]  nxt[nxt[fast]]  go on?
start  3     3     1          4               yes
1      1     4     2          0               no
second = nxt[1] = 4;  nxt[1] = 0
net 1: 3 1 -> 24 8      net 2: 4 2 -> 32 16
```

Both match. In team 2 the player right after `fast` existed (player `2`), but the one after that did not, so the loop stopped with `slow` on the first middle.

Now the second sample. One player: `nxt[1] = 0`, so the loop does not run; `second = 0`, the cut changes nothing, and we print `9` and `empty`. Two players `1 → 2`: `nxt[2] = 0`, so again no round; `slow = 1`, `second = 2`, and after the cut we print `5` and `6`. Three players `3 → 2 → 1`: one round takes `slow` to `2` and `fast` to `1`; then `nxt[1] = 0` stops it. `second = 1`, and we print `30 20` and `10`.

> **Note:** After the split, both halves are proper lists: each starts at its head and ends with `0`. That is what later code needs. Merge sort, for example, sorts each half on its own and would walk straight into the other half if the cut were missing.

Why is this always right? At the top of each round, **"`slow` is at place `1 + r` and `fast` at place `1 + 2r`."** The loop ends at `r = (n - 1) / 2`, so `slow` is the last player of the first half. Saving `nxt[slow]` keeps the second half, and setting `nxt[slow] = 0` ends the first half. No other link changes, so both halves keep their batting order.

In the array pool, the loop test `nxt[nxt[fast]]` is always safe, because `nxt[0]` is a real slot holding `0`. With real nodes it is `fast.next.next`, and it is safe only because `fast.next != null` was checked just before it. Keep the two checks in that order even in array code, so the same loop works when you move to nodes.

Now three wrong turns worth seeing.

**Wrong turn 1: the second-middle loop.**

```python
while fast != 0 and nxt[fast] != 0:
```

This is the loop that finds the **second** middle. On odd orders it stops at the same place, so team 1 is right. On team 2 it runs one more round, `slow` stops on player `4`, and the halves come out `24 8 32` and `16`: 3 and 1. **Lesson: for "split in half, first half bigger", you need the first middle. Check the loop on `n = 2`: it must give 1 and 1.**

**Wrong turn 2: no cut.**

```java
return slow.next;      // slow.next is never set to null
```

The second half is found correctly, so the second line is right. But the first half still runs on into the second, and printing from the head prints the whole order: `55 22 77 11 66 33 44`. **Lesson: finding where to split is half the job. A split is not done until the first half ends with null.**

**Wrong turn 3: rounding down when counting.**

```cpp
int firstLen = len / 2;
```

For even `len` this is right. For odd `len` it rounds down, so the first half gets 3 of 7 players and the extra one goes to net 2. On team 1 it prints `55 22 77` and `11 66 33 44`. For `len = 1` the first half is empty. **Lesson: "the first half gets the extra" is `(n + 1) / 2`. Write the rounding down next to a small odd case before you code it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do `slow` and `fast` both start on `head`? Yes.
- Is the loop the first-middle one, with the near check first? Yes.
- Do we save `nxt[slow]` before we set it to `0`? Yes.
- Do we print the first half from `head` and the second from the returned player? Yes.
- Do we print `empty` when the second half is `0`? Yes.

[[code-tabs]]

The printing helper is the same for both halves; only the start changes. In C++ and Java it appends to one output buffer, so `10^4` teams still print fast.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one round, and the last frame of each team shows the cut and where the second half starts.

[[visual:split-nets-dry-run]]

### What is the time complexity?

The loop runs about `n / 2` rounds, each with constant work, and the cut is two steps. So the time complexity of the split is `O(n)` per team, and `O(sum of n)`, at most `5 · 10^4`, for the whole input. Printing the two halves is one more walk.

### What is the space complexity?

Two markers and one saved link, `second`. That is `O(1)` extra space, and the halves are the same nodes as before, with one link changed.

### Interesting observations

- This problem and the middle-deletion problem both use the first-middle loop. The difference is the start: here `slow` starts on the head and stops **on** the first middle; there it started on a dummy and stopped **before** it.
- If the problem wanted the **second** half to get the extra player, the cut would go after place `n / 2`. Start both markers on a dummy in front of the head and keep the first-middle loop: then `slow` stops exactly at place `n / 2`. Check it on `n = 4` and `n = 5`.
- In merge sort on a linked list, splitting with the second middle is a real bug: on a list of 2 nodes the "first half" is both nodes, and the recursion never gets smaller.
- On an odd team, `fast` ends **on** the last player; on an even team it ends on the second-last. Either way it never steps off the list, which is why `fast` itself never needs a null check in this loop.
- The split uses no new nodes. The two halves are the same players with one link changed, so there is nothing to allocate or free, in any language.
- The cut is the same idea as in the earlier odd-even regroup problem: when you split a list, the last node of each piece must end with null, or the pieces are still joined.

### Common mistakes

- The second-middle loop, which gives the first half `n / 2 + 1` players on even `n`.
- Forgetting the cut, so the first half prints the whole order.
- Cutting before saving: `nxt[slow] = 0` first loses the second half.
- `n / 2` instead of `(n + 1) / 2` in a counting solution.
- Starting `fast` on `nxt[head]` but keeping the first-middle condition: it stops one round early on odd lengths (5 players split 2 and 3), and with real nodes a one-player team reads `null.next`.
- Not printing `empty` for a team of one player.
- Using the player number as the place.

### Testing against the brute force

The slicing brute force is the partner for a stress test. Generate many short orders, odd and even, with shuffled numbers. The second-middle loop fails on even lengths, the rounding bug on odd lengths, and the missing cut on every length of two or more. Our `anti` tests have `10^4` short even teams and `10^4` short odd teams.

Before any stress test, write the expected halves for `n = 1, 2, 3, 4` by hand: `1 + 0`, `1 + 1`, `2 + 1`, `2 + 2`. Then run your loop on those four and compare. The second-middle loop fails at `n = 2` and `n = 4`, the rounding bug at `n = 1` and `n = 3`, and the missing cut at every `n` from 2 on. Four tiny cases catch all three.

### Edge cases our tests check

One player (second line `empty`), three one-player teams in a row, two players stored in reverse, three players, teams of 1 to 6 players in one input, orders stored in order and in reverse, repeated numbers, the smallest and largest numbers, and single teams of `49999` and `5 · 10^4` players.

### Interview follow-ups

- "Sort a linked list in `O(n log n)`." Split with this function, sort each half, merge. The split must use the first middle, or a list of 2 never shrinks.
- "Is the list a palindrome?" Split, reverse the second half, compare the halves node by node. Reversal is the next chapter.
- "Split the list into `k` parts whose sizes differ by at most one, bigger parts first." Count once; then each part has `n / k` nodes, and the first `n % k` parts get one extra. Here counting is simpler than two pointers, and that is fine.
- "Reorder the list as first, last, second, second-last, …." Split, reverse the second half, then weave the two halves together.

**Reflection: to split a list in half with the extra node in front, stop the slow pointer on the first middle, save its `next`, and cut there; then both halves are real lists that end with null.**
