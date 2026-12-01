## Problem

**A roster of `n` guards is a chain: `h` is at the top and `next[i]` is the guard after `i` (`0` = none). Every week the last guard moves to the top. Print the roster after `k` weeks, where `k` can be `10^18`, by relinking in `O(n)` time and `O(1)` extra memory.**

```text
Input                        Output
1                            142 158 104 117 125 131
6 3 8
125 142 104 158 117 131
6 4 5 0 1 2
```

From guard 3 the roster is `3 5 1 6 2 4`, with badges `104 117 125 131 142 158`. After 6 weeks the roster is back where it started, so 8 weeks act like 2 weeks: the last two guards move to the top.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, when you see a huge number like `10^18` next to a small one like `5 · 10^4`, ask "does the process repeat?" Here it does, every `n` weeks, and that is the whole key.

Let's break the statement into its **key parts**:

- Each roster is a **chain of links**: `h` is the top guard, `next[i]` is the guard after `i`.
- One week moves the **last** guard to the **top**. This is a **rotation to the right** by one place.
- After `k` weeks, the last `k` guards (if `k < n`) have moved to the top, in their old order.
- `k` can be `10^18`, so we cannot do the weeks one by one, and `k` needs a **64-bit** integer.
- We relink: only `next` links change, and the extra memory is `O(1)`.
- The **top guard usually changes**, so the function returns the new top.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int rotateRight(vector<int>& nxt, int head, long long k) {
    // count the guards and find the last one
    // reduce k; if nothing moves, return head
    // find the new last guard; cut and re-join; return the new top
}
```

We don't know every line yet. But we know what goes in (links, the top guard, `k`) and what comes out (the new top guard). The new order lives inside `nxt`.

### Questions about the input

- Can a roster have one guard? **Yes.** It never changes.
- Can `k` be `0`? **Yes.** Then nothing changes.
- Can `k` be bigger than `n`? **Yes**, much bigger: up to `10^18`.
- Can `k` be an exact multiple of `n`? **Yes.** Then nothing changes either. This case breaks a common first attempt.
- Do we know `n` without walking? **Yes**, the input gives it. But the function only gets the links, so it counts; with real nodes you would always have to count.
- How big? **Up to `10^4` rosters, with at most `5 · 10^4` guards in total.**

### Questions about the output

- What do we print? **Badge numbers**, from the new top.
- Can two outputs be correct? **No.** A rotation is fixed by `k`.

> **Note:** `k` does not fit in a 32-bit `int`. In C++ and C use `long long`, in Java `long`, and in JavaScript read it as a `BigInt`, because a `Number` cannot hold every integer above `2^53` exactly.

### Choosing what to store

The input is an **array pool**: guard `i` is node `i`, `badge[i]` is its value and `nxt[i]` is its `next`, with `0` as null. We need no dummy here, and only a few variables: the count `n`, the old last guard `tail`, the new last guard `new_tail`, and the new top `new_head`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each roster by badge, top first, with `n = 5`.

```text
1 2 3 4 5    k = 2    ->  4 5 1 2 3
```

**Why this example?** Two weeks move the last two guards, `4` and `5`, to the top, in their old order. The roster splits into two parts, `1 2 3` and `4 5`, and the parts swap places.

```text
1 2 3 4 5    k = 5    ->  1 2 3 4 5
```

**Why this example?** After 5 weeks every guard has had one turn at moving to the top, and the roster is back to the start. So `k` and `k - 5` give the same roster, and in general only `k % n` matters.

```text
1 2 3 4 5    k = 7    ->  4 5 1 2 3
```

**Why this example?** `7 % 5 = 2`, so it is the same as the first example. This is the idea that turns `10^18` into a small number.

We will use the first sample for the hand run. Its guard numbers are shuffled, and `k = 8` is bigger than `n = 6`, so we must reduce it.

Some observations:

- Rotating by `r = k % n` moves the last `r` guards to the top. If `r = 0`, nothing moves.
- So the answer is two pieces swapped: the first `n - r` guards (call them `A`) and the last `r` guards (call them `B`). The new roster is `B` then `A`.
- To swap them we need three guards: the last guard of `A` (the **new tail**), the first guard of `B` (the **new head**) and the last guard of `B` (the **old tail**).
- Only **three links** change: the new tail now ends the roster, the old tail now links to the old head, and the answer starts at the new head.

### Brute force

The most direct idea follows the story: repeat `k` times, "move the last guard to the top". In a singly linked list, one move needs the guard **before** the last one, so it walks the whole roster:

```python
for _ in range(k):
    before = head
    while nxt[nxt[before]] != 0:
        before = nxt[before]
    last = nxt[before]
    nxt[before] = 0
    nxt[last] = head
    head = last
```

It is correct, and it shows exactly what one week does. But each week costs `O(n)`, and `k` can be `10^18`. Even at a billion steps a second that takes more than thirty years, so this idea times out on any big `k`. Our tests have plenty.

The first fix is obvious once you see the cycle: use `k % n` weeks instead of `k`. That makes it `O(n^2)` at worst, about `2.5 · 10^9` steps for `5 · 10^4` guards: still too slow. We need to do all `r` moves at once.

For small tests we use a different checker: walk the roster into a Python list, slice it with `order[n - r:] + order[:n - r]`, and print. That is `O(n)` but copies the roster.

### Optimal

Let's draw the first example with boxes and arrows. `n = 5`, `r = 2`:

```text
before:  head -> [1] -> [2] -> [3] -> [4] -> [5] -> 0
                               ^ new tail    ^ old tail
after:   head -> [4] -> [5] -> [1] -> [2] -> [3] -> 0
```

Three links changed: `3` now points to `0` (it is the new last guard), `5` now points to `1` (the old top joins after the old last guard), and the answer starts at `4`, which was `next` of `3`.

Here is the plan in four steps:

1. Walk to the last guard, counting: this gives `n` and `tail`.
2. Compute `r = k % n`. If `r == 0`, return `head`.
3. Walk from `head` to the `(n - r)`-th guard: that is `new_tail`, and `new_head = nxt[new_tail]`.
4. Set `nxt[new_tail] = 0` and `nxt[tail] = head`. Return `new_head`.

```python
def rotate_right(nxt, head, k):
    n = 1
    tail = head
    while nxt[tail] != 0:
        tail = nxt[tail]
        n += 1
    r = k % n
    if r == 0:
        return head
    new_tail = head
    for _ in range(n - r - 1):
        new_tail = nxt[new_tail]
    new_head = nxt[new_tail]
    nxt[new_tail] = 0
    nxt[tail] = head
    return new_head
```

Why `n - r - 1` steps? `new_tail` starts on the 1st guard, and each step moves it one place down. After `n - r - 1` steps it is on guard number `n - r`, the last guard of part `A`.

Let's run the first sample by hand. The roster is `3 5 1 6 2 4`, with badges `104 117 125 131 142 158`, and `k = 8`.

```text
step 1, counting:  tail = 3 (n = 1), 5 (2), 1 (3), 6 (4), 2 (5), 4 (6); nxt[4] = 0, stop
step 2:            r = 8 % 6 = 2, not 0
step 3, finding:   n - r - 1 = 3 steps: new_tail = 3 -> 5 -> 1 -> 6
                   new_head = nxt[6] = 2
step 4, relink:    nxt[6] = 0       (6 is the new last guard)
                   nxt[4] = 3       (old last guard 4 -> old top 3)
answer:            2 4 3 5 1 6  ->  badges 142 158 104 117 125 131
```

It matches. Part `A` was `3 5 1 6` and part `B` was `2 4`; the answer is `B` then `A`.

Now the second sample, which is all corners. `k = 0`: `r = 0`, return `head`. `n = 3`, `k = 6`: `r = 0` again, the roster comes back unchanged. One guard with `k = 10^18`: `r = 10^18 % 1 = 0`, unchanged. Seven guards with `k = 10^18`: `10^18 % 7 = 1`, so it is one move, and the last guard `7` goes to the top. In every case only `r` matters, and `r` is always less than `n`.

> **Note:** The `r == 0` check is not just a speed trick. Without it, step 3 walks `n - 1` steps to the old tail, and `new_head = nxt[tail]` is `0`: the roster is lost. When a formula has a "nothing to do" value, check for it before you use the formula.

Why is this always right? After `r` weeks, the guard that was at place `n - r + 1` (the first guard of `B`) has reached the top, and every guard keeps its neighbours inside its own part. Inside `A` nothing changed, inside `B` nothing changed, and the only new neighbours are "last of `B`, then first of `A`", which is `nxt[tail] = head`. The new end is the last of `A`, which is `nxt[new_tail] = 0`. Those are exactly the two links we change.

There is also a neat variant: first close the roster into a circle with `nxt[tail] = head`, then walk `n - r` steps from the old tail to the new tail and cut there. It even handles `r == 0` on its own, because then it walks back to the old tail and cuts where the roster ended before. Both versions are `O(n)`.

With real nodes the code reads the same, one arrow at a time. In C++ the counting walk is `while (tail->next) { tail = tail->next; n++; }`, the finding walk moves `newTail = newTail->next` exactly `n - r - 1` times, and the relink is `newHead = newTail->next; newTail->next = nullptr; tail->next = head;`. In Java, `null` replaces `nullptr`. No node is created or freed: a rotation only re-hangs the nodes that are already there, which is why the extra memory is a handful of variables. The array version and the pointer version are the same boxes and arrows, drawn in two ways.

Now four wrong turns worth seeing.

**Wrong turn 1: one week at a time.** The brute force above. Correct, but `O(n · k)`. **Lesson: when a process repeats with period `n`, reduce the count with `% n` first, and then look for a way to do all the remaining steps at once.**

**Wrong turn 2: forget the cut.**

```java
Guard newHead = newTail.next;
tail.next = head;          // join the old top after the old tail
return newHead;            // but newTail.next still points to newHead
```

The roster is now a circle: `2 4 3 5 1 6 2 4 3 …`. The printing loop never meets `null`, and the program is stopped for time or memory. **Lesson: when the end of a list moves, the new last node must get a null `next`, every time.**

**Wrong turn 3: no `r == 0` check.** With `k = 6` and `n = 3`, the walk ends on the last guard and the new top is "none". In our C++ version this prints nothing at all for that roster. **Lesson: test `k = 0`, `k = n` and `k = 2n` on purpose; they are the inputs where "move `r` guards" means "move none".**

**Wrong turn 4: rotate the wrong way.** Walking `r` steps instead of `n - r` puts the first `r` guards at the bottom. That is a rotation to the **left**. With `n = 5` and `r = 2`, `4 5 1 2 3` becomes `3 4 5 1 2`. **Lesson: check your direction on a small example by hand: who is on top after one week?**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `k` read into a 64-bit variable (`long long`, `long`, `BigInt`)? Yes.
- Does the counting walk start with `n = 1` at `head` and stop on the last guard? Yes.
- Is `r = k % n`, and do we return `head` when `r == 0`? Yes.
- Does the finding walk take `n - r - 1` steps from `head`? Yes.
- Do we read `new_head = nxt[new_tail]` **before** setting `nxt[new_tail] = 0`? Yes.
- Do we link `nxt[tail] = head`, and return `new_head`? Yes.

[[code-tabs]]

The JavaScript version reads `k` as a `BigInt` and takes `k % BigInt(n)`, which is small, so it turns the remainder back into a `Number` for the loop. Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: the first frames count the guards, the next frames walk to the new last guard, and the last frame cuts and re-joins.

[[visual:roster-dry-run]]

### What is the time complexity?

The counting walk is `n - 1` steps. The finding walk is `n - r - 1` steps, fewer than `n`. The relinking is two steps. So the time complexity is `O(n)` per roster, whatever `k` is, and `O(sum of n)`, at most `5 · 10^4`, for the whole input. Computing `k % n` is one operation. The week-by-week idea was `O(n · k)`.

### What is the space complexity?

We use a few variables: `n`, `r`, `tail`, `new_tail` and `new_head`. That is `O(1)` extra space. The slicing checker needed a copy of the whole roster.

### Interesting observations

- The rotation by `r` to the right is the same as a rotation by `n - r` to the left. Both describe the same cut point.
- Rotating never changes which guards are neighbours inside a part. That is why only two links change, plus the new head.
- The counting walk is needed with real nodes, because a list does not know its own length. If a list class keeps a `size` field and a `tail` pointer, step 1 disappears, but step 3 still needs a walk.
- Every rotation by `r` can be undone by a rotation by `n - r`. So after `k` weeks and then `n - k % n` more weeks, the roster is back at the start, which is a quick self-check for your code.
- `k % n` is safe because `n ≥ 1`. A roster with no guards would need its own check, to avoid `% 0`.
- An array would rotate by copying every element. A list rotates by changing two links, after one walk to find where to cut. This is one of the few places where a list rotation is cheaper than an array rotation.

### Common mistakes

- Doing `k` single moves instead of reducing `k` first.
- Keeping `k` in a 32-bit `int`.
- Forgetting `nxt[new_tail] = 0`, which turns the roster into a circle.
- Forgetting the `r == 0` case, which loses the roster.
- Walking `r` steps instead of `n - r`, which rotates to the left.
- Returning the old `head` instead of `new_head`.
- Reading `new_head` after the cut, when `nxt[new_tail]` is already `0`.

### Testing against the brute force

The slicing checker is a perfect partner for a stress test. Generate small rosters with `k` from `0` to `3n`, so that `k = 0`, `k = n`, `k = n - 1` and `k > n` all happen, plus a few `k` near `10^18`. The "no cut" bug fails on any `r ≠ 0`, the "no `r == 0` check" bug needs a multiple of `n`, and the "left" bug needs `r ≠ n - r`. Give each run a time limit, so a looping program fails quickly.

### Edge cases our tests check

One guard with `k = 0` and with huge `k`, two guards with odd and even `k`, `k = n`, `k = n - 1`, `k = 1`, `k = 2n + 2`, `k = 10^18` and `10^18 - 1`, multiples of `n`, thousands of short rosters with `0 < k < n` (the `anti` test for the cut), and rosters of `5 · 10^4` guards with huge `k`.

### Interview follow-ups

- "Rotate to the left by `k`." Use `r = k % n` and cut after the `r`-th node instead of the `(n - r)`-th.
- "Rotate an array in place with `O(1)` extra space." Reverse the whole array, then reverse the first `r` and the last `n - r` elements.
- "Rotate a doubly linked list." The same cut and join, but each changed link has a `prev` partner that must change too.

**Reflection: when a step repeats every `n` times, reduce `k` to `k % n`; then a rotation is just a cut and a join: find the new last node, end the list there, and hang the old front after the old tail.**
