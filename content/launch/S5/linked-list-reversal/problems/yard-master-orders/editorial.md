## Problem

**A rake of coaches is a chain: `h` is next to the engine and `next[i]` is coupled behind coach `i` (`0` = far end). Carry out `q` orders one after another; each order reverses the coaches at positions `l` to `r` of the current rake. Print the final rake.**

```text
Input                 Output
6 2 3                 6 2 3 1 5 4
6 5 1 0 4 2
2 4
1 3
```

The rake is `3 1 6 2 5 4`. The first order turns positions 2 to 4, the coaches `1 6 2`, around, and the rake becomes `3 2 6 1 5 4`. The second order turns positions 1 to 3, now the coaches `3 2 6`, around, and the rake becomes `6 2 3 1 5 4`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** One order is exactly the march-past problem: reverse positions `l` to `r` of a chain. What is new here is **many** orders on one chain, and the question every interviewer will ask next: "how much does all of it cost?"

Let's break the statement into its **key parts**:

- The rake is a **chain of links** from `h`. Coach numbers are only names.
- An order names **positions**, counted from the engine end, starting at `1`.
- Orders are done **one after another**. Positions in order 2 refer to the rake as order 1 left it.
- The coach next to the engine **can change**: any order with `l = 1` and `r > 1` changes it.
- The rake can be long (`5 · 10^4` coaches), and there can be many orders (`3 · 10^4`).
- The **sum of `r`** over all orders is at most `2 · 10^6`. That number is the budget for our work, and it is not an accident that it is the sum of `r` and not the sum of `r − l + 1`. We will see why.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int flipStretch(vector<int>& nxt, int n, int head, int l, int r) {
    // reverse positions l..r of the chain that starts at head
    // return the new head
}

// main: read the rake; for each order, head = flipStretch(nxt, n, head, l, r); print the rake
```

What goes in to one call: the links, the size, the current head, and the two positions. What comes out: the new head. The links change inside `nxt`, and `main` must carry the returned head into the next order.

### Questions about the input

- Can an order have `l = r`? **Yes.** It changes nothing.
- Can an order have `l = 1`? **Yes.** Then the head changes.
- Can an order have `r = n`? **Yes.** Then nothing follows the stretch.
- Can two orders overlap? **Yes.** Each works on the current rake.
- How long can one stretch be? **Up to `n`**, the whole rake.
- What is bounded in total? **The sum of `r`, at most `2 · 10^6`.**

### Questions about the output

- What do we print? **All `n` coach numbers**, once, after the last order.
- Do we print after each order? **No.** Only at the end.
- Can two outputs be right? **No.**

> **Note:** "Print only at the end" matters for speed. Printing the whole rake after each order would cost `O(n)` per order, which is exactly the cost we are trying to avoid.

### Choosing what to store

The rake stays as it came: the array pool `nxt`, with `0` for `null` and one spare slot `n + 1` for the dummy. For one order we use the four names from the march-past problem:

- `before`: the coach just before position `l` (the dummy when `l = 1`);
- `first`: the coach at position `l`, which ends up last in the stretch;
- `prev`, `cur`: the reversal pair; after the loop, `prev` starts the reversed stretch and `cur` is the coach after it.

And one name that lives across orders: `head`, which `main` updates after every call.

### Positions move

One more point before we solve it. A position is not a coach. After an order, coaches change positions, and the next order's `l` and `r` point at whatever coaches stand there now. In sample 1, coach 1 stands at position 2 at the start. The first order turns positions 2 to 4, and coach 1 moves to position 4. The second order turns positions 1 to 3, and coach 1, at position 4, is not in it at all, although at the start it was inside that range. So we cannot read all the orders first and work out each coach's final place from the original rake alone. The orders must be done **in order**, on the current rake. That is also why each order must start by walking from the current head: the walk is how a chain answers "which coach is at position `l` now?"

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
rake 1 2 3 4 5, orders (1, 5), (2, 3), (4, 4)   ->  5 3 4 2 1
```

**Why this example?** It is sample 2. The first order reverses everything, so the head changes from 1 to 5. The second order then works on `5 4 3 2 1`, not on the original rake. The third order is one coach and must change nothing.

```text
rake 5 3 1 6 2 4, orders (1, 2), (1, 3), (1, 4), (1, 5), (1, 6)   ->  4 6 3 5 1 2
```

**Why this example?** Every order starts at position 1, so the head changes five times. A program that forgets to keep the new head goes wrong at the second order already. Try it by hand before reading on: `5 3 1 6 2 4` becomes `3 5 1 6 2 4`, then `1 5 3 6 2 4`, then `6 3 5 1 2 4`, then `2 1 5 3 6 4`, then `4 6 3 5 1 2`.

```text
rake 3 1 6 2 5 4, orders (2, 4), (1, 3)   ->  6 2 3 1 5 4
```

**Why this example?** It is sample 1. The first order has a coach before it and coaches after it, so both stitches matter; the second order starts at the head. We will use it for the hand run.

Some observations:

- One order is self-contained: it needs the current chain and the current head, and it produces a new chain and a new head.
- The cost of one order on a chain has two parts: **walking** to position `l` (`l − 1` steps) and **turning** `r − l + 1` arrows. Together that is about `r` steps.
- The coaches after position `r` are never touched by that order, except the one coach that `cur` lands on.

### Brute force

**Idea 1: rebuild the rake for every order.** Walk the whole chain into a list, reverse the slice from `l` to `r` in the list, and write all `n` links back from the list.

```python
order = []
cur = head
while cur != 0:
    order.append(cur)
    cur = nxt[cur]
order[l - 1:r] = order[l - 1:r][::-1]
for a, b in zip(order, order[1:]):
    nxt[a] = b
nxt[order[-1]] = 0
head = order[0]
```

It is correct. But every order costs `O(n)`: two full passes over the rake, even when the order turns just two coaches at the front. With `n = 5 · 10^4` and `q = 3 · 10^4`, that is `1.5 · 10^9` steps. In Python that is many minutes. This is the first slow idea, and our tests have an input made for it: the longest rake and the most orders, each order turning one to three coaches near the engine.

**Idea 2: swap coaches pair by pair, finding each by walking.** To reverse positions `l` to `r`, swap the coach at `l` with the coach at `r`, then `l + 1` with `r − 1`, and so on, until the two meet in the middle. A chain has no "coach at position `p`" lookup, so each swap walks from the head to both positions. One swap costs up to `r` steps, and there are `(r − l + 1) / 2` swaps. One order that turns the whole rake of `5 · 10^4` coaches costs about `2.5 · 10^4 × 5 · 10^4 ≈ 10^9` steps. Forty such orders, which the budget allows, are `4 · 10^10`. Even C++ cannot do that in a second. This is the second slow idea, and it is what you get when you treat a list like an array.

**Idea 3: keep a separate array of the order.** Walk the chain once into a list `order`, then do every order as `order[l − 1:r] = reversed(…)` on the list, and print the list at the end. This one is actually fast: each order costs `O(r − l + 1)` for the slice, and reaching position `l` costs nothing, because an array has `O(1)` indexing. We use it as our **checker**. But it no longer changes the chain at all; the links in `nxt` stay as they were, and the answer lives in a second copy. When the task is "carry out the orders on the rake", the rake is the chain, and the chain must change.

Here is a complexity check. What is the least we can do on the chain itself?

- To reach position `l`, a singly linked chain must be walked `l − 1` steps from the head. There is no shortcut.
- To reverse the stretch, each of its `r − l + 1` arrows must turn once.
- So one order costs about `r` steps, and all orders cost about the **sum of `r`**, plus `n` to read and print.

Now the constraint makes sense. The statement bounds the sum of `r`, which is exactly the cost of walking plus turning. If it bounded only the sum of the lengths `r − l + 1`, the input could hold `3 · 10^4` orders with `l = r = n`, each of length 1, and each would still walk `5 · 10^4` coaches: `1.5 · 10^9` steps again. On a plain chain, the walk is the price, and the constraint pays for it.

### Optimal

Do every order on the chain directly, with the sub-range reversal from the march-past problem, and keep the head between orders.

For one order:

1. `nxt[dummy] = head`, with `dummy = n + 1`.
2. `before = dummy`, then `l − 1` steps: `before = nxt[before]`. Then `first = nxt[before]`.
3. `prev = 0`, `cur = first`; then `r − l + 1` rounds of `after = nxt[cur]; nxt[cur] = prev; prev = cur; cur = after`.
4. Stitch: `nxt[before] = prev` and `nxt[first] = cur`.
5. Return `nxt[dummy]`.

In `main`, every call is `head = flipStretch(nxt, n, head, l, r)`. That one assignment is the whole difference between this problem and the march-past problem, and it is the most common bug.

```python
def flip_stretch(nxt, n, head, l, r):
    dummy = n + 1
    nxt[dummy] = head
    before = dummy
    for _ in range(l - 1):
        before = nxt[before]
    first = nxt[before]
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[before] = prev
    nxt[first] = cur
    return nxt[dummy]
```

Why is it safe to reuse the same dummy slot for every order? Because the first line of each call sets `nxt[dummy] = head` again. Whatever the dummy pointed to after the last order, it now points to the current head. The dummy is never part of the printed rake, because the print starts at `head`, not at the dummy.

Let's run sample 1 by hand. `next[1..6] = 6 5 1 0 4 2`, `head = 3`, and the dummy is `7`.

**Order 1: `l = 2`, `r = 4`.** `nxt[7] = 3`. The walk takes 1 step: `before = 3`. Then `first = nxt[3] = 1`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      1    6                 nxt[1] = 0       1     6
2      6    2                 nxt[6] = 1       6     2
3      2    5                 nxt[2] = 6       2     5
```

Stitches: `nxt[3] = 2` and `nxt[1] = 5`. We return `nxt[7] = 3`; the head did not change. The rake is now `3 → 2 → 6 → 1 → 5 → 4`.

**Order 2: `l = 1`, `r = 3`.** `nxt[7] = 3`. The walk takes 0 steps: `before = 7`, the dummy. Then `first = 3`.

```text
round  cur  after = nxt[cur]  nxt[cur] = prev  prev  cur
1      3    2                 nxt[3] = 0       3     2
2      2    6                 nxt[2] = 3       2     6
3      6    1                 nxt[6] = 2       6     1
```

Stitches: `nxt[7] = 6` and `nxt[3] = 1`. We return `nxt[7] = 6`, the new head. The walk from 6 is `6 → 2 → 3 → 1 → 5 → 4`, and we print `6 2 3 1 5 4`. It matches.

Notice two things. In order 2, `nxt[2]` was read as `6`, which is the value order 1 wrote. The second order really works on the rake that the first order left. And the total work was `1 + 3` steps for order 1 and `0 + 3` for order 2: `7` steps, which is `r₁ + r₂ = 4 + 3` exactly. The cost formula is not just a bound; on this example it is the actual count.

Now sample 2 quickly. The rake is `1 2 3 4 5`. Order `(1, 5)` turns all five arrows and stitches the dummy to 5 and coach 1 to 0: the head is now 5, and the rake is `5 4 3 2 1`. Order `(2, 3)` walks one step to `before = 5`, turns coaches 4 and 3, and stitches `5 → 3` and `4 → 2`: `5 3 4 2 1`. Order `(4, 4)` walks three steps to `before = 4`, turns the one arrow of coach 2 to 0, and then the stitches write `4 → 2` and `2 → 1`, exactly the arrows that were there. We print `5 3 4 2 1`.

Let's also count the work on our two speed tests, to see the budget in action. On the test with `3 · 10^4` tiny orders near the engine, every order has `r ≤ 5`, so the whole run walks and turns at most `1.5 · 10^5` arrows; the rebuild idea copies `5 · 10^4` coaches for each of those orders. On the test with forty orders that each turn the whole rake, every order has `r = 5 · 10^4`, so the whole run is `2 · 10^6` steps, exactly the budget; the pair-by-pair idea walks about `10^9` steps for each of those orders. Same inputs, same answers, and a difference of about a thousand times in work. That gap, not a constant factor, is what separates TLE from a pass.

> **Note:** When `l = 1`, the head changes, and when `l > 1` it does not. You never have to check which case you are in: `nxt[dummy]` is right in both. Return it every time and assign it every time.

Why is the whole program right? After each order, this sentence is true: **`head` is the coach next to the engine, and following `nxt` from `head` gives the rake exactly as the orders so far would leave it.** It is true before the first order (it is the input). If it is true before an order, the call reverses positions `l` to `r` of exactly that rake (that is the march-past proof) and returns its new head, which `main` stores. So it is true after the order. After the last order, printing from `head` prints the answer.

Now some wrong turns worth seeing.

**Wrong turn 1: rebuilding everything per order.** This is Idea 1. It is correct, and on the samples it is instant, so it feels done. On our test with `5 · 10^4` coaches and `3 · 10^4` tiny orders, it does `1.5 · 10^9` steps and gets **TLE**. **Lesson: before you write the loop, multiply: cost of one step × number of steps. If the answer is above about `10^8`, find where the waste is. Here it is copying coaches that the order does not touch.**

**Wrong turn 2: indexing a list like an array.** This is Idea 2. A function `coachAt(p)` that walks from the head looks innocent, but called inside a loop over the stretch, it turns `O(r)` into `O(r^2)`. On our test with forty orders that each turn the whole rake, it gets **TLE**. **Lesson: on a linked list, a walk inside a loop is a hidden nested loop. Walk once, then keep your place.**

**Wrong turn 3: throwing away the new head.** A learner writes `flipStretch(nxt, n, head, l, r);` without `head =`. The function itself is right, and so is the first order. But after an order with `l = 1`, the old head is somewhere in the middle of the rake. The next order counts positions from the wrong coach, and the final print starts in the middle. On sample 1 it prints `3 1 5 4`. **Lesson: when a function returns the new head, assign it. A changed head is the one value the caller cannot see by itself.**

**Wrong turn 4: one round short.** The loop runs `r − l` times. The coach at position `r` is never turned, `prev` stops one coach early, and the stitches cut the rake. On sample 1 it prints `6 3 1 2 5 4`. **Lesson: the number of nodes from position `l` to position `r` is `r − l + 1`. Check it on `l = r`: one node, one round.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does each call set `nxt[dummy] = head` before walking? Yes.
- Does the walk take `l − 1` steps, and the loop `r − l + 1` rounds? Yes.
- Is `first` saved before the loop, for the second stitch? Yes.
- Does each call return `nxt[dummy]`? Yes.
- Does `main` assign the returned head every time? Yes.
- Is the array `n + 2` long, so the dummy fits? Yes.
- Do we print once, at the end, from `head`? Yes.
- Is input read fast? Up to `9 · 10^4` numbers in one line or many, so use the fast reader in Java and `sys.stdin.buffer` in Python.

[[code-tabs]]

The function is the same as in the march-past problem. The new part is one line in `main`, and the thinking about cost.

## Testing / Reflection

Let's watch the code on the first sample. Each frame is one arrow turned; the stitch frames show where each order ties its stretch back in, and the second order's stitch moves the head.

[[visual:shunting-dry-run]]

### What is the time complexity?

One order costs `l − 1` walking steps, `r − l + 1` rounds, and two stitches: `O(r)`. All orders together cost `O(sum of r)`, at most `2 · 10^6`. Reading the rake and printing it cost `O(n)`. So the time complexity is `O(n + sum of r)`, about `2 · 10^6` simple steps. The two slow ideas were `O(n · q)` (about `1.5 · 10^9`) and `O(sum of (r − l) · r)` (up to `4 · 10^10` on our tests).

### What is the space complexity?

The `nxt` array is the input. On top of it we keep a few names and one spare slot: `O(1)` extra space. The rebuild idea and the checker both needed an extra list of `n` coaches.

### Interesting observations

- The same order twice undoes itself. Our edge tests use this: the answer must be the starting rake.
- An order with `l = r` costs `l` steps of walking and changes nothing. It is not free on a chain.
- The cost depends on where the stretch is, not only on how long it is. A short stretch at the far end costs almost as much as reversing the whole rake, because the walk dominates.
- An array copy reaches position `l` in `O(1)` but must move `r − l + 1` items; the chain must walk `l − 1` steps but then only turns arrows. Here both are bounded by `r`, so they tie. On other tasks, such as cutting a stretch out and moving it elsewhere, the chain wins clearly: three stitches, no copying.
- If all orders were known to start at position 1, there would be no walk at all, and the cost would be the sum of the lengths. That is the "reverse the first `k`" job from the earlier chapter, repeated. The walk only appears when stretches start deeper in the rake.
- The output never depends on how the coaches were numbered, only on the chain. Our tests use shuffled rakes so that a program which quietly assumes `1, 2, …, n` fails.
- The dummy slot is reused for every order. Setting `nxt[dummy] = head` at the start of each call is what makes that safe.

### Common mistakes

- Not assigning the returned head in `main`.
- Rebuilding or printing the whole rake inside the order loop.
- Writing a helper "coach at position `p`" and calling it inside the reversal.
- Running the reversal `r − l` times.
- Forgetting the second stitch, which loses everything after position `r`.
- Doing the orders on the original rake instead of the current one.
- Reading the input slowly; with tens of thousands of lines, `Scanner` in Java or `input()` in Python can be the slow part.

### Testing against the brute force

The array-copy checker is the natural partner for a stress test: same orders, same answer, no shared code. Use small rakes, shuffled, with many orders of every kind: at the front, at the back, one coach, the whole rake, overlapping. For speed, use the anti tests: the longest rake with `3 · 10^4` tiny orders near the engine (it breaks the rebuild idea), and forty orders that each turn the whole rake (it breaks the pair-by-pair idea). A correct solution finishes both in a few hundred milliseconds even in Python.

### Edge cases our tests check

One coach, two coaches turned once and twice, the whole rake in one order, only one-coach orders, orders that all touch an end, five orders that all start at position 1, an order repeated to undo itself, orders that all end at `n`, overlapping and nested stretches, a stretch in the middle, the largest rake with `3 · 10^4` mixed orders, `3 · 10^4` tiny orders near the engine, forty full-length orders, `3 · 10^4` orders all starting at position 1, and one full turn of a straight rake of `5 · 10^4` coaches.

### Interview follow-ups

- "What if the sum of `r` is not bounded?" Then a plain chain is too slow, because the walk to `l` can be long every time. The standard answer is a balanced tree keyed by position with a lazy "reversed" flag (an implicit treap or a splay tree), which does each order in `O(log n)`. That is far beyond this chapter, but say that you know the walk is the bottleneck.
- "What if orders name coaches, not positions?" Then you do not need to walk to find the start, but you must still know which of the two named coaches comes first, and the reversal itself is the same.
- "Print the rake after every order." Then the output alone is `O(n · q)`, and no trick saves you. Ask whether the full rake is really needed each time.

**Reflection: many reversals on one chain are just one reversal repeated, so get one right, keep the head it returns, and count the cost honestly: on a chain, reaching position `l` costs `l` steps, and that is what the constraint is paying for.**
