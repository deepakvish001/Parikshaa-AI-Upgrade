## Problem

**A batting order is a chain: `h` is the opening batter and `next[i]` is the batter after batter `i` (`0` = none). Reverse the first `k` batters by relinking, keep the rest in place, and print the new order.**

```text
Input                 Output
2                     5 1 6 3 4 2
6 4 3                 1 3 2
5 0 6 2 4 1
3 3 2
0 3 1
```

The first order is `3 6 1 5 4 2`. Its first 4 batters, `3 6 1 5`, come in reversed as `5 1 6 3`, and `4 2` keep their places. The second order is `2 3 1` with `k = 3`, so the whole order turns into `1 3 2`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask: "What happens to the batters after the first `k`?" They stay, in the same order, and they must still be reachable. That one sentence is the step most first attempts forget.

Let's break the statement into its **key parts**:

- The order is a **chain of links**: `h` first, then `next` after `next`.
- Only the **first `k`** batters change order. The rest keep their places, behind them.
- We must **relink**, not copy into a new list.
- The **opening batter changes** (unless `k = 1`): the old `k`-th batter becomes the opener.
- The old opener ends up **`k`-th**, and it must point to the first batter that was not reversed. This is important.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int reverseFirstK(vector<int>& nxt, int head, int k) {
    // turn the arrows of the first k batters around
    // join the old opener to the rest of the order
    // return the new opener
}
```

We don't know every line yet. But we know what goes in (the links, the opener, `k`) and what comes out (the new opener). The links of the first `k` batters change inside `nxt`.

### Questions about the input

- Can `k` be 1? **Yes.** Then nothing changes.
- Can `k` be `n`? **Yes.** Then the whole order is reversed and there is no "rest".
- Is the order `1, 2, 3, …`? **No.** It is whatever the chain says.
- Can an order have one batter? **Yes.** Then `k = 1` and nothing changes.
- How big? **Up to `10^4` orders, `10^5` batters in total.**

### Questions about the output

- What do we print? **All `n` jersey numbers**, in the new order.
- Is anybody ever dropped? **No.** The output always has `n` numbers.
- Can two outputs be right? **No.** The new order is fully fixed.

> **Note:** These questions look small, but each edge answer is a test: `k = 1` (nothing changes), `k = n` (no rest to join), and `k = n − 1` (a rest of exactly one batter). A good solution handles all three without any `if`.

### Choosing what to store

The input is an **array pool**: batter `i` is node `i`, `nxt[i]` is its arrow, and `0` is `null`. With real nodes, each batter is a `Node` with one `next` pointer, and the steps are the same.

We will need three moving pointers. In the lesson, every arrow change was one line; here three arrows matter at once, so we give them clear names:

- `cur`: the batter whose arrow we turn now;
- `prev`: the batter before `cur` in the **old** order, which `cur` must now point to;
- `after`: the batter after `cur` in the old order, saved before the arrow turns.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
order 2 4 1 3, k = 1        ->  2 4 1 3
```

**Why this example?** It is the smallest change: reversing one batter does nothing. A correct method should need no special case for it.

```text
order 2 3 1, k = 3          ->  1 3 2
```

**Why this example?** The whole order is reversed. After the reversal there is no rest, so the old opener must point to `0`.

```text
order 3 6 1 5 4 2, k = 4    ->  5 1 6 3 4 2
```

**Why this example?** It is the first order of sample 1. It has a reversed part of 4 and a rest of 2. The old opener 3 must end up pointing to batter 4. We will use it for the hand run.

Some observations:

- Inside the first `k`, every arrow must point the **other way**: if `6` came after `3`, now `3` comes after `6`, so `6` must point to `3`.
- The first batter of the old order has nobody before it, so after the turn it points to "nothing", for a moment. Then it must be joined to the rest.
- Turning one arrow is `O(1)`. There are `k` arrows to turn and one join, so the work is `O(k)` plus the walk to print.

### Brute force

The most direct idea: copy the order into a list and let the list do the work.

```python
order = []
cur = head
while cur != 0:
    order.append(cur)
    cur = nxt[cur]
order = order[:k][::-1] + order[k:]
```

It is correct and `O(n)`. It is our **checker**. But it changes no link: the chain in memory is the same as before, and only the printed order is right. When a problem says "reverse the list", the list itself must change, because other code holds pointers into it.

Another tempting shortcut is to leave the arrows alone and swap what the batters **hold**: swap the data of the first and the `k`-th node, then the second and the one before the `k`-th, and so on. In a real list each node holds data, so swapping data looks like a reversal from outside. But here the nodes **are** the batters, and in general other code may hold pointers to particular nodes and expect them to keep their data. Swapping contents changes what those pointers see. Relinking keeps every node's identity and only changes the order.

There is also a slow way that does relink: for `i` from 2 to `k`, walk to the `i`-th batter, unlink it and put it at the front. Each walk is up to `k` steps, so this is `O(k^2)`: `5 · 10^9` steps when `k = 10^5`. We want one pass.

Here is a complexity check. Can we do better?

- `O(k)` relinks: each of the first `k` arrows changes once. We cannot change fewer arrows, because every one of them must point the other way.
- To do it in one pass, we need, at each step, the batter before `cur` (to point to) and the batter after `cur` (to go on to). That is exactly `prev` and `after`.

### Optimal

Let's turn one arrow by hand. The order is `3 6 1 5 4 2`, and we have already turned the arrow of 3. Now `prev = 3`, `cur = 6`.

```text
before:  0 <- [3]    [6] -> [1] -> [5] -> [4] -> [2] -> 0
               prev   cur
after:   0 <- [3] <- [6]    [1] -> [5] -> [4] -> [2] -> 0
                      prev   cur
```

Four lines do it, in this order:

1. `after = nxt[cur]`: remember batter 1, because the next line destroys the only arrow to it.
2. `nxt[cur] = prev`: batter 6 now points back to batter 3.
3. `prev = cur`: batter 6 is the new "batter before".
4. `cur = after`: move on to batter 1.

The order matters. If line 2 ran before line 1, `nxt[6]` would already be 3, and batter 1 (and everything behind it) would be unreachable. It is the "read before you overwrite" rule again: line 1 reads the arrow that line 2 overwrites.

After `k` rounds:

- `prev` is the old `k`-th batter. Its arrow now points back into the reversed part, so it is the **new opener**.
- `cur` is the first batter that was not reversed, or `0` if `k = n`.
- `head` (the old opener) points to `0`, because in round 1 `prev` was still `0`.

So one more line joins the two parts: `nxt[head] = cur`. Then we return `prev`.

```python
def reverse_first_k(nxt, head, k):
    prev = 0
    cur = head
    for _ in range(k):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[head] = cur
    return prev
```

Let's run the first order of sample 1 by hand. `next[1..6] = 5 0 6 2 4 1`, `head = 3`, `k = 4`, so the order is `3 6 1 5 4 2`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      3    6                 nxt[3] = 0       3     6
2      6    1                 nxt[6] = 3       6     1
3      1    5                 nxt[1] = 6       1     5
4      5    4                 nxt[5] = 1       5     4
join   -    -                 nxt[3] = 4       5     4
```

The new opener is `prev = 5`. Walk: `5 → nxt[5] = 1 → nxt[1] = 6 → nxt[6] = 3 → nxt[3] = 4 → nxt[4] = 2 → nxt[2] = 0`. That prints `5 1 6 3 4 2`. It matches.

Now the second order, `2 3 1` with `k = 3`. `next[1..3] = 0 3 1`.

```text
round  cur  after  turn            prev  cur
1      2    3      nxt[2] = 0      2     3
2      3    1      nxt[3] = 2      3     1
3      1    0      nxt[1] = 3      1     0
join   -    -      nxt[2] = 0      1     0
```

Here `cur` is `0` after the loop, so the join writes `nxt[2] = 0`, which it already was. No special case was needed for `k = n`. The walk from 1 prints `1 3 2`.

And `k = 1` on `2 4 1 3`: one round sets `after = 4`, `nxt[2] = 0`, `prev = 2`, `cur = 4`; the join sets `nxt[2] = 4` back. We return 2, and nothing changed. Again, no special case.

Last, the second order of sample 2: `5 4 3 2 1` with `k = 2`, where `next[1..5] = 0 1 2 3 4`.

```text
round  cur  after  turn            prev  cur
1      5    4      nxt[5] = 0      5     4
2      4    3      nxt[4] = 5      4     3
join   -    -      nxt[5] = 3      4     3
```

The new opener is 4, then 5, and the join sends 5 on to 3, so the walk prints `4 5 3 2 1`. Only two arrows turned, and one arrow was joined; batters 3, 2 and 1 kept their old links.

> **Note:** The join `nxt[head] = cur` works because `head` still holds the old opener. We never moved `head` during the loop; only `prev` and `cur` moved. Keeping the old head in its own variable is what makes the join a single line.

Why is this always right? Before round `r` (counting from 1), this sentence is true: **the first `r − 1` batters of the old order form a chain from `prev` back to the old opener, which points to `0`; `cur` is the `r`-th batter, and from `cur` the old order continues untouched.** Round `r` saves `cur`'s old arrow, points `cur` at `prev`, and moves both on, so the sentence holds for `r + 1`. After `k` rounds, the reversed part runs from `prev` to `head`, and `cur` starts the untouched rest; the join links them.

Now some wrong turns worth seeing.

**Wrong turn 1: turning before saving.** `nxt[cur] = prev; cur = nxt[cur];` moves `cur` **backwards**, to `prev`. On the first round `prev` is `0`, so the loop runs off into "nothing" and the rest of the order is gone. **Lesson: when you overwrite the only arrow to something, save it first.**

**Wrong turn 2: forgetting the join.** Without `nxt[head] = cur`, the old opener keeps the `0` it got in round 1. On the first order the output is `5 1 6 3`, and batters 4 and 2 vanish. It passes when `k = n`, which is why tests with a rest are needed. **Lesson: when you cut a chain in two to work on one part, plan how to tie it back before you start.**

**Wrong turn 3: one round too many.** A loop `for (step = 1; step <= k + 1; …)`, or "one more round to finish", reverses `k + 1` batters. On the first order it gives `4 5 1 6 3 2`. **Lesson: count rounds on a tiny case: `k = 1` must run exactly one round.**

**Wrong turn 4: returning the old head.** `return head` gives the batter who is now `k`-th. The walk prints `3 4 2` on the first order: the first `k − 1` batters are unreachable. **Lesson: after a reversal, the head is the last node you touched, `prev`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `prev` start at `0` and `cur` at `head`? Yes.
- Does each round save `after` before turning the arrow? Yes.
- Does the loop run exactly `k` times? Yes.
- Is the join `nxt[head] = cur`, with `head` unchanged? Yes.
- Do we return `prev`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one arrow turned around, and then the join that ties the reversed part to the rest.

[[visual:batters-dry-run]]

### What is the time complexity?

The loop runs `k` rounds of four `O(1)` lines, and the join is one more line: `O(k)` to change the order. Printing walks all `n` batters. Reading the input is `O(n)`. So the time complexity is `O(n)` per order, `O(sum of n)`, at most `10^5`, for the whole input.

### What is the space complexity?

Three variables (`prev`, `cur`, `after`) and the old `head`: `O(1)` extra space. The brute force needed a list of `n` batters.

### Interesting observations

- With `k = n` this is the classic "reverse a linked list", and the join writes `0`, which is harmless.
- The rest of the order is never touched. Batter 4 still points to 2, exactly as before.
- The three pointers move together like a small window: `prev` is always one batter behind `cur`, and `after` is one ahead, for a moment.
- Reversing in groups of `k` (reverse the first `k`, then the next `k`, and so on) is this same loop run again from `cur`, with one join per group. You will meet it in the reversal chapter.
- With real pointers the four lines read `after = cur->next; cur->next = prev; prev = cur; cur = after;` and the join is `head->next = cur;`.
- The loop never compares `k` with `n`. It does not need to know how long the order is; it only needs `k ≤ n`, which the input promises. If `k` could be bigger than `n`, `cur` would reach `0` inside the loop and `nxt[0]` would be read: a crash with real pointers. Then you would add `cur != 0` to the loop condition.

### Common mistakes

- Turning the arrow before saving `next`.
- Forgetting the join, so the rest disappears.
- Running `k + 1` or `k − 1` rounds.
- Returning `head` instead of `prev`.
- Moving `head` inside the loop, so the join has no old opener to work on.
- Building a new list and calling it a reversal.
- Returning nothing and hoping the caller's `head` changed: in Java, Python and with a plain `int` or `Node*` parameter in C++, the function only has a copy of `head`, so the new opener must come back as the return value.

### Testing against the brute force

The list-slicing brute force is the natural partner for a stress test. Use shuffled orders (so jersey numbers do not hint at positions), many small orders in one input, and a mix of `k = 1`, `k = n`, and `k` in between. The missing join only shows when `k < n`, the extra round only when `k < n`, and the wrong return only when `k > 1`, so every kind of `k` must appear.

### Edge cases our tests check

One batter, two batters with `k = 2` and with `k = 1`, `k = n`, `k = n − 1`, `k = 2` in a shuffled order, a reversed order with `k = 3`, the same order with `k = 1, 2, 3`, a reversed prefix followed by a one-batter order, a rest of one batter with the biggest number, `10^4` tiny orders in one input, and single orders of `10^5` batters with `k = n`, `k = 1` and small `k`.

### Interview follow-ups

- "Reverse the batters from position `l` to position `r`." Walk to the batter before `l`, run the same loop for `r − l + 1` rounds, and make two joins instead of one.
- "Reverse in groups of `k`." Repeat the loop from `cur`, joining each group's old first batter to the next group's new first batter. Keep the previous group's old first batter in a variable for that join.
- "Do it recursively." `reverse(cur, k)` reverses the rest first and turns one arrow on the way back. It is neat, but the depth is `k`, too deep for `10^5` in some languages.

**Reflection: reversing a chain is turning arrows one at a time, and each turn destroys a path forward, so save `after` first, keep the old head for the join, and return `prev`.**
