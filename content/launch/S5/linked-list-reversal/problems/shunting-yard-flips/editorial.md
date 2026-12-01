## Problem

**A rake of coaches is a chain from the front coach `h` (`next[i]` = the coach behind `i`, `0` = none). Each move `l r p` cuts out the coaches at places `l` to `r`, turns that piece around, and couples it after the `p`-th coach of the rake that is left (`p = 0`: at the front). Do all moves by relinking and print the final rake.**

```text
Input                 Output
1                     5 4 3 2 6 1
6 2 4
6 5 0 1 3 2
2 4 3
1 2 0
```

The rake is `4 1 6 2 5 3`. Move `2 4 3` cuts `1 6 2`, leaving `4 5 3`; the piece comes back as `2 6 1` and goes after the third coach of `4 5 3`: `4 5 3 2 6 1`. Move `1 2 0` cuts `4 5`, leaving `3 2 6 1`; the piece comes back as `5 4` and goes at the front: `5 4 3 2 6 1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the first question for a move like this is: "In which rake is `p` counted, before the cut or after it?" The two readings give different answers, and one of them has a nasty case where `p` falls inside the piece. Here the statement settles it: `p` is counted in the rake **after** the cut. As we will see, that choice also makes the code simple.

Let's break the statement into its **key parts**:

- The rake is a **chain of links**: `h` first, then `next` after `next`.
- A move has **three steps** in a fixed order: cut places `l..r`, turn the piece, couple it after place `p`.
- Places `l` and `r` are counted in the rake **before** the move.
- Place `p` is counted in the rake that is **left after the cut**, which has `n − (r − l + 1)` coaches. So `p` can never point inside the piece.
- `p = 0` means "at the very front"; `p = n − (r − l + 1)` means "at the very back".
- The **front coach can change** in two ways: when `l = 1` (the front coach is cut out) and when `p = 0` (the piece comes to the front). This is important.
- Moves are done **one after another**; each move sees the rake that the previous move left.
- We must **relink**, not copy into an array.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void shunt(vector<int>& nxt, int l, int r, int p) {
    // nxt[0] is the front coach (slot 0 is a dummy in front of the rake)
    // 1. cut places l..r out and turn the piece around
    // 2. close the gap in the rake
    // 3. couple the piece after place p of the rake that is left
}
```

The function returns nothing. The dummy in slot `0` always points to the current front coach, so the caller reads the rake from `nxt[0]`, whatever happened to the front.

It helps to count what a real yard would do. Cutting a piece means uncoupling it at two points: in front of place `l` and behind place `r`. Coupling it back means two new couplings: in front of the piece's new first coach and behind its new last coach. And closing the gap is one more coupling. In list terms that is "two links broken, three links made", plus turning the piece, which in a list means turning its `len − 1` inner arrows (the loop also writes the piece's last arrow, which the paste overwrites). Keeping this picture in mind tells you how many writes to expect.

### Questions about the input

- Can the piece be one coach (`l = r`)? **Yes.** Then the turn changes nothing, and the move just moves one coach.
- Can the piece be the whole rake (`l = 1`, `r = n`)? **Yes.** Then the rake left is empty, `p` must be `0`, and the move turns the whole rake.
- Can `p = l − 1`? **Yes.** Then the piece goes back to where it came from, so the move turns the piece in place.
- Can `p` be bigger than `l − 1`? **Yes.** Then the piece moves toward the back.
- Can `p` point inside the piece? **No.** `p` counts coaches of the rake left after the cut, and the piece is not in it.
- How big? **`n` and `q` up to `2000`, and their sums over all rakes are at most `2000` each.**

### Questions about the output

- What do we print? **All `n` coach numbers** after all the moves, front to back.
- Can a coach be lost or repeated? **No.** Every move keeps all `n` coaches.
- Can two answers be right? **No.** Each move is fully fixed.

> **Note:** The small limits are a hint. `n · q` is at most `4 · 10^6`, so a move may cost `O(n)`: a few walks along the rake. What it must not cost is `O(n^2)`, which is what you get when you treat the list like an array and fetch "the coach at place `i`" again and again.

### Choosing what to store

The input is an **array pool**: coach `i` is node `i`, `nxt[i]` is its arrow, and `0` is `null`. With real nodes, each coach is a `Node` with one `next` pointer, and the steps are the same.

Slot `0` is never a coach, so it becomes a **dummy** coach coupled in front of the rake: `nxt[0] = h`. We set it once, before the first move, and every move keeps it right. With the dummy, "the coach before place 1" exists (it is the dummy), and "after place 0" also means "after the dummy". Both front cases turn into ordinary cases.

We need these names inside a move:

- `a`: the coach just **before** the piece (the dummy if `l = 1`);
- `first`: the piece's first coach before the turn; after the turn, it is the piece's **last** coach;
- `prev`, `cur`, `after`: the three pointers that turn the piece;
- `b`: the coach of the rake left **after which** the piece is coupled (the dummy if `p = 0`).

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
rake 1 2 3 4 5, move 2 4 1      ->  1 4 3 2 5
```

**Why this example?** Here `p = l − 1`: the rake left is `1 5`, and coupling after its first coach puts the piece back where it was. The move is the classic "reverse the coaches from place `l` to place `r`".

```text
rake 1 2 3 4 5 6, move 1 3 2    ->  4 5 3 2 1 6
```

**Why this example?** The front coach `1` is cut out (`l = 1`), and the piece is coupled further back (`p = 2`). The new front is `4`, a coach that was not in the piece and was not at the front before. A solution that only updates the front when `p = 0` gets this wrong.

```text
rake 4 1 6 2 5 3, move 2 4 3    ->  4 5 3 2 6 1
```

**Why this example?** It is the first move of sample 1. The piece moves toward the back. In the old rake, place `3` is coach `6`, which is **inside** the piece; in the rake left, place `3` is coach `3`. Counting `p` in the wrong rake puts the piece inside itself. We will use it for the hand run.

Some observations:

- Each move is made of steps we already know: walk to a place, reverse a stretch of a chain, unlink a stretch, insert a chain after a node.
- After the cut, the rake left is an **ordinary chain** from the dummy. Place `p` in it is just `p` steps from the dummy. No arithmetic with `l`, `r` or the piece's length is needed.
- After the turn, the piece is an **ordinary chain** too: from its new first coach `prev` to its new last coach `first`, which points to `0`. To couple it anywhere we need its two ends, and we have both.
- So the move splits into two independent halves: **cut and turn**, then **paste**. That split is the whole idea.

### Brute force

A first idea, if you think of the rake as an array, is to work out the **new order of places** and then fetch each coach. The rake left is the old places `1 … l−1` and `r+1 … n`, in order; its `j`-th coach is old place `j` if `j < l` and old place `j + len` otherwise, where `len = r − l + 1`. The new rake is: the first `p` coaches of the rake left, then old places `r, r−1, …, l`, then the rest of the rake left.

```cpp
int coachAt(const vector<int>& nxt, int place) {
    int cur = nxt[0];
    for (int i = 1; i < place; i++) cur = nxt[cur];
    return cur;
}
```

With `coachAt`, the move builds the list of `n` coaches in the new order and relinks them one after another. It is correct, and it is how many people first think about such moves. But `coachAt` walks from the front every time. For `n` coaches that is `1 + 2 + … + n`, about `n^2 / 2` steps per move: `2 · 10^6` for `2000` coaches, and `4 · 10^9` for `2000` moves. Too slow.

Our **checker** keeps the rake as a Python list and uses slices: `piece = order[l-1:r][::-1]`, `rest = order[:l-1] + order[r:]`, `order = rest[:p] + piece + rest[p:]`. That is `O(n)` per move, fast enough, but it is an array, not a linked list, and it changes no link.

Here is a complexity check. Can we do better?

- A move changes only a few links at the borders, plus the `len` links inside the piece. But to **find** places `l` and `p` in a singly linked list we must walk to them: `O(n)` in the worst case. So `O(n)` per move is the natural target, and `O(n · q) ≤ 4 · 10^6` in total is tiny.
- The brute force is slow because it walks to every place separately. If we walk once to place `l − 1`, turn the piece in one pass, and walk once to place `p`, the move costs `O(n)`.

### Optimal

We do the move in two halves. Each half leaves the lists in a clean state that the next half can rely on.

**Half 1: cut and turn.**

Walk `l − 1` steps from the dummy to `a`, the coach just before the piece. Let `first = nxt[a]`. Now turn `len = r − l + 1` arrows, starting at `first`, with `prev = 0`:

```python
a = walk(nxt, 0, l - 1)
first = nxt[a]
prev = 0
cur = first
for _ in range(r - l + 1):
    after = nxt[cur]
    nxt[cur] = prev
    prev = cur
    cur = after
nxt[a] = cur
```

When the loop ends:

- `prev` is the old place-`r` coach, now the piece's **front**;
- `first` is the old place-`l` coach, now the piece's **back**, and `nxt[first] = 0` (it got `prev = 0` in the first round);
- `cur` is the coach that stood just **after** the piece (old place `r + 1`), or `0` if `r = n`.

Then `nxt[a] = cur` closes the gap: the coach before the piece is coupled straight to the coach after it. Here is the first move of sample 1 drawn out:

```text
before:   [0] -> 4 -> 1 -> 6 -> 2 -> 5 -> 3 -> 0
                a   first        cur
turned:   piece: 2 -> 6 -> 1 -> 0          (prev = 2, first = 1)
gap shut: [0] -> 4 -> 5 -> 3 -> 0          (nxt[4] = 5)
```

**Half 2: paste.**

The rake left is an ordinary chain from the dummy, with `n − len` coaches. Walk `p` steps from the dummy to `b`. Then couple the piece between `b` and the coach after it, with two writes, in this order:

```python
b = walk(nxt, 0, p)
nxt[first] = nxt[b]
nxt[b] = prev
```

The first write points the piece's back coach at whatever followed `b` (maybe `0`). The second points `b` at the piece's front coach. The order matters: the first write **reads** `nxt[b]`, and the second write **overwrites** it. Swap them and `nxt[first]` reads the new value, `prev`, the piece's own front: the piece becomes a loop, and everything after `b` is lost.

```text
rake left: [0] -> 4 -> 5 -> 3 -> 0      p = 3, so b = 3
paste:     [0] -> 4 -> 5 -> 3 -> 2 -> 6 -> 1 -> 0
                            b    prev      first (nxt[first] = old nxt[3] = 0)
```

Here is the whole move:

```python
def shunt(nxt, l, r, p):
    a = walk(nxt, 0, l - 1)
    first = nxt[a]
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[a] = cur
    b = walk(nxt, 0, p)
    nxt[first] = nxt[b]
    nxt[b] = prev
```

`walk(nxt, start, steps)` just follows `steps` links from `start`.

### Why every case is right

The code has no `if`. That is not luck; it is the point of the two halves. Let's prove that both halves are right in **every** case, and then look at what the move does in terms of the old rake.

**Claim 1: after half 1, the dummy leads to the old rake without the piece, in order, ending at `0`; and the piece is a separate chain from `prev` to `first`, in reverse order, ending at `0`.**

Before the move, the rake from the dummy is `[0], c1, c2, …, cn, 0`, where `ci` is the coach at place `i`.

- The walk of `l − 1` steps from the dummy stops at `a = c(l−1)`, or at the dummy itself when `l = 1`. In both cases `nxt[a] = cl`, so `first = cl`. The walk never goes past `c(l−1)`, because `l − 1 ≤ n − 1`.
- The turning loop is the three-pointer reversal run for exactly `len` rounds. Before round `i` (counting from 1), the coaches `cl … c(l+i−2)` form a chain from `prev` back to `cl`, which points to `0`, and `cur = c(l+i−1)`. After `len` rounds, `prev = cr`, the chain `cr → c(r−1) → … → cl → 0` is the turned piece, and `cur = c(r+1)`, or `0` when `r = n`. Because the loop runs exactly `len` times, it never reads past `cr`, so it never touches coaches outside the piece.
- The write `nxt[a] = cur` changes one link. The coaches `c1 … c(l−1)` still link to each other as before, `a` now links to `c(r+1)`, and `c(r+1) … cn` still link as before. So the dummy leads to `c1 … c(l−1), c(r+1) … cn, 0`.

The edge cases fit without change:

- `l = 1`: `a` is the dummy, and `nxt[0] = cur` makes `c(r+1)` the new front. The front changed, and no `if` was needed.
- `r = n`: `cur = 0`, so `nxt[a] = 0` ends the rake at `a`.
- `l = 1` and `r = n`: the rake left is empty, `nxt[0] = 0`.
- `l = r`: one round, `nxt[cl] = 0`, `prev = first = cl`. The piece is one coach.

**Claim 2: for every `p` from `0` to `n − len`, half 2 puts the whole piece right after the `p`-th coach of the rake left, and keeps everything else.**

Call the rake left `d1, d2, …, dm`, with `m = n − len`.

- The walk of `p` steps from the dummy stops at `b = dp`, or at the dummy when `p = 0`. Since `p ≤ m`, the walk never runs past `dm`.
- Before the writes, `nxt[b]` is `d(p+1)`, or `0` when `p = m`. The first write sets `nxt[first] = d(p+1)`: the piece's back now leads to `d(p+1)`. The second write sets `nxt[b] = prev`: `b` now leads to the piece's front.
- The rake from the dummy is now `d1 … dp, cr, c(r−1), …, cl, d(p+1) … dm, 0`. That is exactly the move.

The edge cases again fit without change: `p = 0` couples after the dummy, so the piece's front becomes the new front coach; `p = m` couples after the last coach, and `nxt[first]` becomes `0`; `m = 0` (the whole rake was the piece) forces `p = 0`, and the piece is coupled after the dummy, ending at `0`.

**What the move does to the old rake.** It helps to see the three kinds of `p` in terms of the old places, because that is how people usually picture the yard:

```text
p < l - 1:  c1 .. cp | cr .. cl | c(p+1) .. c(l-1) | c(r+1) .. cn      piece moves forward
p = l - 1:  c1 .. c(l-1) | cr .. cl | c(r+1) .. cn                     piece turned in place
p >= l:     c1 .. c(l-1) | c(r+1) .. c(p+len) | cr .. cl | c(p+len+1) .. cn   piece moves back
```

When `p < l`, the `p`-th coach of the rake left is old place `p`, because nothing before place `l` moved. When `p ≥ l`, it is old place `p + len`, because the `len` coaches of the piece were taken out in front of it. The case `p = l − 1` is the boundary: `b = a`, and since `nxt[a]` was just set to `cur`, the paste writes `nxt[first] = cur` and `nxt[a] = prev`. Those are exactly the two joins of the classic in-place reversal of places `l..r`. So "reverse a sublist" is the special case `p = l − 1` of this move.

**Why there is no "p inside the piece" case.** If `p` were counted in the old rake, a value with `l ≤ p ≤ r − 1` would ask us to couple the piece after one of its own coaches. That is meaningless, and code that tries it builds a loop. Counting `p` in the rake left removes the case from the problem, and doing the cut **before** looking for `b` removes it from the code: when we walk to `b`, the piece is no longer in the chain we walk on, so `b` cannot be one of its coaches. Code that looks for the place first and cuts second has to translate `p` into an old place (`p` or `p + len`) and must get that translation right; the two-halves order needs no translation at all.

Here are the three kinds side by side, on one rake from our tests, `7 3 1 5 2 6 4`, each move done on the original rake:

```text
move    piece    turned   rake left       b (p-th of rake left)   result
5 6 1   2 6      6 2      7 3 1 5 4       7                       7 6 2 3 1 5 4
3 5 2   1 5 2    2 5 1    7 3 6 4         3                       7 3 2 5 1 6 4
2 3 4   3 1      1 3      7 5 2 6 4       6                       7 5 2 6 1 3 4
```

The first move has `p = 1 < l − 1 = 4`: the piece moves forward, and `b = 7` is old place 1. The second has `p = 2 = l − 1`: `b = 3` is the coach that stood just before the piece, so the piece is turned in place. The third has `p = 4 ≥ l = 2`: `b = 6`, which was old place `p + len = 6`. The code did the same four things in all three moves; only the two walks stopped at different coaches.

The third move is also where the place-before-cut mistake shows. Counting four steps in the **old** rake reaches coach `5`, old place 4, and pasting after it gives `7 5 1 3 2 6 4`: the piece lands two places (`len` places) too early. If `p` had been 2 or 3, the old place would have been a coach of the piece itself.

Let's run sample 1 by hand. `next[1..6] = 6 5 0 1 3 2`, `head = 4`, so the rake is `4 1 6 2 5 3`, and `nxt[0] = 4`.

Move 1: `l = 2`, `r = 4`, `p = 3`, `len = 3`.

```text
a = walk 1 step from 0 = 4          first = nxt[4] = 1
round  cur  after  turn          prev  cur
1      1    6      nxt[1] = 0    1     6
2      6    2      nxt[6] = 1    6     2
3      2    5      nxt[2] = 6    2     5
cut:   nxt[4] = 5                  rake left 4 5 3, piece 2 6 1
b = walk 3 steps from 0 = 3        nxt[1] = nxt[3] = 0, nxt[3] = 2
```

The rake is `4 5 3 2 6 1`.

Move 2: `l = 1`, `r = 2`, `p = 0`, `len = 2`.

```text
a = walk 0 steps from 0 = 0        first = nxt[0] = 4
round  cur  after  turn          prev  cur
1      4    5      nxt[4] = 0    4     5
2      5    3      nxt[5] = 4    5     3
cut:   nxt[0] = 3                  rake left 3 2 6 1, piece 5 4
b = walk 0 steps from 0 = 0        nxt[4] = nxt[0] = 3, nxt[0] = 5
```

The walk from `nxt[0] = 5` is `5 → 4 → 3 → 2 → 6 → 1 → 0`. We print `5 4 3 2 6 1`. It matches. In move 2 both front cases happened at once (`l = 1` and `p = 0`), and the dummy handled both.

Now the first rake of sample 2, `1 2 3 4 5`, with three moves:

- `2 4 1`: `a = 1`, the piece `2 3 4` turns to `4 3 2`, the cut sets `nxt[1] = 5`, and `b = 1 = a` (the in-place case): `nxt[2] = 5`, `nxt[1] = 4`. The rake is `1 4 3 2 5`.
- `5 5 0`: `a` is the fourth coach, `2`; the piece is the single coach `5`; the cut sets `nxt[2] = 0`; `b` is the dummy: `nxt[5] = nxt[0] = 1`, `nxt[0] = 5`. The rake is `5 1 4 3 2`.
- `1 2 3`: `a` is the dummy; the piece `5 1` turns to `1 5`; the cut sets `nxt[0] = 4`, leaving `4 3 2`; `b` is `2`, the third coach: `nxt[5] = nxt[2] = 0`, `nxt[2] = 1`. The rake is `4 3 2 1 5`.

We print `4 3 2 1 5`. The second rake has one coach, and its move `1 1 0` cuts it, turns it, and couples it back after the dummy: `1`. The third rake, `3 1 4 2`, gets the move `1 4 0`: the whole rake is the piece, the rake left is empty, and the piece is coupled after the dummy: `2 4 1 3`.

Why do both walks start from the dummy, and not from the front coach or from where the last move ended? Because the dummy is the one coach whose place never changes: it is always place 0. The front coach can change in every move, and "where the last move ended" means nothing to the next move, whose `l` and `p` are counted from the front. Starting from the dummy also means a walk of `0` steps is meaningful: it stays on the dummy, which is exactly "before place 1". A walk that starts at the front coach would need `l − 2` steps for `a`, and a special case for `l = 1`, because there is no coach before the front one. One fixed starting point, one formula, no cases.

> **Note:** In every move, exactly `len + 3` links are written: `len` inside the piece, one to close the gap, and two to paste. Everything else is reading. If your code writes more links than that, some write is probably undoing another.

Now some wrong turns worth seeing.

**Wrong turn 1: finding the place before the cut.** It feels efficient to walk to place `p` first, while walking to place `l` anyway. But then `p` is counted in the old rake. On sample 1, move 1, three steps from the dummy in `4 1 6 2 5 3` reach coach `6`, which is **inside** the piece. After the cut and turn, the "paste after `6`" writes `nxt[1] = nxt[6]`, which is `1` itself, and `nxt[6] = 2`: the piece turns into a little loop off to the side, and the rake reads `4 5 3`. For `p < l` the old and new places agree, so tests with only small `p` pass. **Lesson: when a structure changes in the middle of an operation, decide which version each index refers to, and do the change that removes a case before you count.**

**Wrong turn 2: no dummy.** Without the dummy, the front coach lives in a variable `head`, and two `if`s are needed: one for `l = 1` (the front coach is cut out, so `head` must become `cur`) and one for `p = 0` (the piece comes to the front, so `head` must become `prev`). It is very common to write the second and forget the first. Then after a move with `l = 1` and `p > 0`, `head` still names the old front coach, which is now the **back** of the piece and points to `0`. Reading the rake from it starts at the back of the piece and misses the coaches in front of it, and later moves walk in the wrong chain. On the move `1 3 2` on `1 2 3 4 5 6`, the right answer is `4 5 3 2 1 6`. **Lesson: every special case at the front is a place for a bug; a dummy removes them all.**

**Wrong turn 3: `r − l` instead of `r − l + 1`.** Places `l` to `r` are `r − l + 1` coaches. A loop that runs `r − l` times leaves coach `r` behind in the rake. With `l = r` it cuts nothing at all: `prev` stays `0`, and the paste writes `nxt[b] = 0`, cutting the rake short. On sample 1 the output is `4 2 5 6 1 3`. **Lesson: count the coaches in a range on a two-coach example before writing the loop bound.**

**Wrong turn 4: the paste writes in the wrong order.** `nxt[b] = prev` first and `nxt[first] = nxt[b]` second makes `nxt[first] = prev`: the piece's back points to the piece's front, and the coaches that followed `b` are lost. **Lesson: when two writes share a cell, the one that reads the old value goes first.**

**Wrong turn 5: treating the list like an array.** The `coachAt(i)` brute force is correct but `O(n^2)` per move. On `2000` coaches and `2000` moves it needs billions of steps. **Lesson: in a linked list, walk to a place once and do all the work there; never fetch places one by one.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `nxt[0]` set to `h` once, before the first move? Yes.
- Does the walk to `a` take `l − 1` steps from the dummy? Yes.
- Does the turning loop run exactly `r − l + 1` times, with `prev` starting at `0`? Yes.
- Is the gap closed with `nxt[a] = cur` **before** the walk to `b`? Yes.
- Does the walk to `b` take `p` steps from the dummy, in the rake left? Yes.
- Is the paste `nxt[first] = nxt[b]` first and `nxt[b] = prev` second? Yes.
- Do we print from `nxt[0]`, not from the old `h`? Yes.

The walk is a tiny helper (`walk`, `walkFrom` or `walk_from`) so that both walks read the same. In C++ it is not called `next` or `advance`, which `std` already uses.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: a frame for each arrow of the piece turned around, one when the gap is closed, and one when the piece is coupled in.

[[visual:yard-dry-run]]

### What is the time complexity?

One move walks `l − 1` steps to `a`, turns `r − l + 1` arrows, and walks `p` steps to `b`. Since `l − 1 + (r − l + 1) ≤ n` and `p ≤ n`, a move costs at most about `2n` steps: `O(n)`. All moves together cost `O(n · q)`, at most about `2 · 2000 · 2000 = 8 · 10^6` simple steps, plus `O(n)` to read and print. So the time complexity is `O(n · q)`. The brute force was `O(n^2 · q)`.

### What is the space complexity?

A few coach numbers per move (`a`, `first`, `prev`, `cur`, `after`, `b`): `O(1)` extra space. The dummy uses slot `0`, which was already there. The slicing checker builds new lists of `n` coaches on every move.

### Interesting observations

- "Reverse places `l..r`" is the move with `p = l − 1`. "Move places `l..r` to another place without turning" would be the same code without the turning loop, using `nxt[a] = nxt[c_r]` to close the gap; that needs the piece's last coach, which the turning loop hands us for free here.
- The cut and the paste are independent: any code that cuts out a chain (and gives back its two ends) can be combined with any code that inserts a chain. Seeing the move as "cut, then paste" is what made every case fall out.
- Every move keeps the rake a single chain of `n` coaches from the dummy. That is a good **assertion** for debugging: after each move, walk from `nxt[0]` and count; if you do not count `n` coaches before `0`, the last move broke something.
- The dummy never moves and is never cut: `l ≥ 1` means the walk to `a` starts at the dummy and the piece starts after it.
- For much bigger limits (say `n, q` up to `2 · 10^5`), `O(n)` per move is too slow, and the rake is kept in a balanced tree keyed by position (an implicit treap) with a lazy "reversed" flag. The cut, turn and paste become `O(log n)` each. The two-halves idea stays exactly the same: split out the piece, flip it, merge it back at place `p` of what is left.
- With real nodes the move reads: `a = walk(&dummy, l - 1); first = a->next;` the reversal loop; `a->next = cur; b = walk(&dummy, p); first->next = b->next; b->next = prev;`.

A last word on how this connects to the rest of the chapter. Every problem here has been the same few moves in a new order: turn arrows with `prev`, `cur` and `after`; keep a coach **before** the part you work on, so you can reconnect it; keep the part's two ends, so you can hang it anywhere; and put a dummy in front, so the front is not special. In the k-group problems the part was a group, and its place was fixed. In the reorder problem there were two parts, woven together. Here the part is any range, and it travels. If you can draw the four borders of a move (`a`, `cur`, `b` and the coach after `b`) and say what each points to before and after, you can write any of these operations.

### Common mistakes

- Counting `p` in the rake before the cut.
- Handling the front with `if`s and forgetting the case `l = 1` with `p > 0`.
- Turning `r − l` coaches instead of `r − l + 1`.
- Writing `nxt[b] = prev` before `nxt[first] = nxt[b]`.
- Forgetting to close the gap (`nxt[a] = cur`), so the walk to `b` runs into the piece.
- Printing from the old `h` instead of `nxt[0]`.
- Fetching every coach with a walk from the front.
- Walking to `a` with `l` steps instead of `l − 1`, which stops on the piece's first coach instead of the coach before it.
- Testing only moves with `p = l − 1`, which is the plain sublist reversal and hides every bug about where the piece goes.

### Testing against the brute force

The slicing checker is the natural partner for a stress test: three slices per move, impossible to get wrong. Use rakes of 1 to 10 coaches with up to 10 moves each, and make sure every kind of move appears often: `l = 1`, `r = n`, `l = r`, the whole rake, `p = 0`, `p = n − len`, `p = l − 1`, `p < l − 1` and `p ≥ l`. Each wrong turn above shows on only some of these: the place-before-cut bug needs `p ≥ l`, the head bug needs `l = 1` with `p > 0`, and the off-by-one is clearest with `l = r`. For speed, one rake of `2000` coaches with `2000` long moves makes the `O(n^2)` move run out of time.

When a stress test fails, print the rake after **every** move from both programs and find the first move where they differ. Then draw that one move on paper with its four borders (`a`, `cur`, `b`, `nxt[b]`) and run your code on the drawing. Because every move is independent of the ones before it (given the rake), one failing move is all you need.

### Edge cases our tests check

One coach; two coaches moved one behind the other and turned as a whole; the whole rake turned twice; the front piece pasted at the very back; the back piece pasted at the very front; a piece moving forward, turning in place, and moving back on the same rake; single coaches moved to the back, to the front, and onto their own place; `l = 1` with `p > 0`; one coach from the middle to the front; three small rakes with every kind of move; a nine-coach rake with long and short pieces; `500` tiny rakes; and rakes of `2000` coaches with `2000` long, front-heavy, back-heavy, single-coach and in-place moves.

### Interview follow-ups

- "Do not turn the piece, just move it." Close the gap with the piece's last coach instead (walk `len − 1` more steps from `first` to find it), and paste its first coach after `b`.
- "Paste the piece turned only if `p` is odd." Turn it after the cut only when needed; the cut and the paste do not change.
- "Answer `q` queries 'which coach is at place `i`' between the moves." A walk per query is `O(n)`; for big limits, the implicit treap answers it in `O(log n)`.
- "Make the move undoable." Record `l`, `r`, `p`; the inverse move cuts the `len` coaches now at places `p + 1 … p + len`, turns them, and pastes them after place `l − 1`.

**Reflection: a move that cuts, turns and pastes looks like a tangle of cases until you do it in the right order: cut and turn first, so the rake left is an ordinary chain, then walk to the place in that chain and couple the piece with two writes; a dummy at the front turns the last two cases into ordinary ones.**
