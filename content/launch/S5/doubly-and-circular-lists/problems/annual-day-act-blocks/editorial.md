## Problem

**`n` acts start in the order `1, 2, ..., n`. Each of `m` moves takes the block of acts from `a` to `b` (contiguous in the current order) and puts it, unchanged inside, right after act `c`, or at the front when `c = 0`. Print the final order. Each move must be O(1).**

```text
Input      Output
8 6        7 5 4 6 8 1 2 3
3 5 7
1 2 8
4 4 0
8 2 6
7 5 0
3 3 2
```

`3 5 7` turns `1 2 3 4 5 6 7 8` into `1 2 6 7 3 4 5 8`. Five more moves later the order is `7 5 4 6 8 1 2 3`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions that matter are: "is the block given by its end acts or by positions?", "what does `c = 0` mean?" and "can `c` be inside the block?"

Let's break the statement into its **key parts**:

- The running order is a **sequence of acts** that keeps changing.
- A move names a block by its **first and last act**, `a` and `b`, not by positions. The block is everything from `a` to `b` in the **current** order.
- The block keeps its **inside order** and goes **right after act `c`**.
- `c = 0` means the **front**.
- `c` is never inside the block, so the move always makes sense.
- We print the order **once**, at the end.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void moveBlock(int a, int b, int c) {
    // cut the block a..b out of the order
    // put it back right after c (0 = the front)
}
```

Two halves: cut, then splice. Each must be O(1), so neither half may walk along the block or search for anything.

### Questions about the input

- Can `a = b`? **Yes**: a block of one act.
- Can the block be the whole show? **Yes**, and then `c` must be 0.
- Can a move change nothing? **Yes**, for example when `c` is the act right before `a`. It is still a valid move.
- How many acts and moves? **Up to 10^5 acts and 4 · 10^4 moves.**
- Is there a limit on block sizes? **Yes**: the total of all block lengths is at most `2 · 10^6`. That only keeps the input checker fast; our solution never walks a block.

### Questions about a move

- Is `c` an act number or a position? **An act number.** "After act 6", wherever act 6 is now.
- Is "after `c`" based on the order **before** or **after** the block is taken out? It is the same: `c` is not in the block, so its neighbour on the right after the cut is well defined.
- Does the block reverse? **No.** It keeps its inside order.

### Questions about the output

- One line? **Yes**, all `n` acts separated by spaces.
- Is every act printed exactly once? **Yes**: moves never add or remove acts.

> **Note:** Naming the block by its end acts, not by positions, is what makes a linked list a perfect fit. In an array we would first have to **find** where `a`, `b` and `c` are now. In a list we just **hold** them: act `k` is node `k`.

Why does the story fit a list so well? On the rehearsal stage, nobody says "move positions 3 to 5". They say "move the dance group, from the Bharatanatyam to the folk song, to after the drama". Acts are named, and the show is a chain: each act only needs to know what comes before it and what comes after it. That is a doubly linked list, told in school words.

Let's say the task once more in our own words: **"cut a run of nodes out of a list and paste it after another node, many times."**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
order: 1 2 3 4 5 6       move 2 3 5
cut 2..3:    1 4 5 6     (block: 2 3)
after 5:     1 4 5 2 3 6
```

**Why this example?** It is the basic case: the block moves to the right, between two other acts. The block's inside order `2 3` stays.

```text
order: 1 2 3 4 5 6       move 4 6 0
cut 4..6:    1 2 3       (block: 4 5 6)
front:       4 5 6 1 2 3
```

**Why this example?** It uses `c = 0`, the front, and the block is a **suffix**: after the cut, nothing follows it. Both ends of the list are involved.

```text
order: 1 2 3 4 5 6       move 3 4 2
cut 3..4:    1 2 5 6
after 2:     1 2 3 4 5 6  (no change)
```

**Why this example?** `c` is the act right before `a`, so the block goes back exactly where it was. A correct move must handle this without breaking any arrows.

We will use the first sample for the hand run: it has moves to the right, to the end, to the front, and a block that starts with the act that a previous move left next to it.

Some observations:

- A move never changes the order **inside** the block, so the arrows between block members can stay as they are.
- Only four acts get new neighbours: the act before `a`, the act after `b`, act `c`, and the act that was after `c`. Plus `a` and `b` themselves, at the edges of the block.
- So a move is a **constant number** of arrow changes, however long the block is.
- To find "the act before `a`" in O(1), every act needs a `prev` arrow. The list must be **doubly** linked.

### Brute force

The most direct idea is a Python list of acts, in the current order:

```python
i = order.index(a)
j = order.index(b, i)
block = order[i:j + 1]
del order[i:j + 1]
k = 0 if c == 0 else order.index(c) + 1
order[k:k] = block
```

It is correct and short. But `index` scans the list, and the slicing shifts every act after the cut and after the insertion point. Each move costs up to `n` steps; with `10^5` acts and `4 · 10^4` moves, that is about `4 · 10^9` element steps. Even in fast C code inside Python's list methods, that is far too slow.

### Why not keep a position for every act?

A tempting middle idea: keep the array **and** an array `where[k]`, the position of act `k`, so that finding `a`, `b` and `c` is O(1). The search is gone, but the move is not: after we cut and re-insert a block, every act between the old place and the new place shifts, and its `where` changes. A move of a short block over a long distance still updates up to `n` positions. The cost was never really the search; it was the **shifting**, and an array cannot move a block without shifting what lies between.

A linked list has no positions at all. "Where is act 6?" has no number as an answer, only "between act 5 and act 7". That is exactly the kind of answer a move needs, and it costs nothing to keep up to date.

### Optimal

Let's make act `k` the node `k` of a **doubly linked list**: `nxt[k]` is the act after it, `prv[k]` the act before it. Add two sentinels: node `0` is **HEAD**, before the first act, and node `n + 1` is **TAIL**, after the last act.

Why node 0 for HEAD? Because the statement uses `c = 0` for "the front", and "right after HEAD" **is** the front. With this choice, `c = 0` is not a special case at all.

A move has two halves.

**Cut the block out.** Let `before = prv[a]` and `after = nxt[b]`. Link them to each other:

```python
nxt[before] = after
prv[after] = before
```

Now the list skips the block. The block itself is untouched: `a`, its members and `b` still point at each other inside, and `prv[a]`, `nxt[b]` still hold their old (now stale) values. We overwrite those next.

**Splice it in after `c`.** Let `rest = nxt[c]`, the act that is now right after `c`. Put the block between `c` and `rest`:

```python
nxt[c] = a
prv[a] = c
nxt[b] = rest
prv[rest] = b
```

That is six writes in all, the same six for every move.

> **Note:** Read `rest = nxt[c]` **after** the cut. If `c` was the act right before `a`, then before the cut `nxt[c]` was `a` itself; after the cut it is `after`. Reading it at the right moment is what makes the "no change" move work.

Here is the whole move in Python:

```python
def move_block(a, b, c):
    before = prv[a]
    after = nxt[b]
    nxt[before] = after
    prv[after] = before
    rest = nxt[c]
    nxt[c] = a
    prv[a] = c
    nxt[b] = rest
    prv[rest] = b
```

At the end, walk from `nxt[0]` until TAIL and print each act.

Let's run the first sample by hand, with `n = 8` (HEAD = 0, TAIL = 9). We show the order after each move, and the four outside acts that changed.

```text
move     before  after  c  rest  order after the move
3 5 7    2       6      7  8     1 2 6 7 3 4 5 8
1 2 8    0       6      8  9     6 7 3 4 5 8 1 2
4 4 0    3       5      0  6     4 6 7 3 5 8 1 2
8 2 6    5       9      6  7     4 6 8 1 2 7 3 5
7 5 0    2       9      0  4     7 3 5 4 6 8 1 2
3 3 2    7       5      2  9     7 5 4 6 8 1 2 3
```

Let's look at three rows closely.

- **Move `1 2 8`.** `before` is HEAD (0): the block is at the front. After the cut, HEAD points at 6. `c = 8` is the last act, so `rest` is TAIL (9): the block goes to the end. Both sentinels did their job, and no `if` was needed.
- **Move `4 4 0`.** A block of one act, `a = b = 4`. `c = 0` puts it right after HEAD, so `rest` is 6, the old first act.
- **Move `8 2 6`.** The block is `8 1 2`, the last three acts. `after` is TAIL. It goes between 6 and 7.

The printed order is `7 5 4 6 8 1 2 3`, the same as expected.

Let's also run the second sample, where two moves change nothing:

```text
move     before  after  c  rest  order after the move
1 3 0    0       4      0  4     1 2 3
2 2 1    1       3      1  3     1 2 3
1 1 3    0       2      3  4     2 3 1
```

In move `1 3 0`, the cut links HEAD to TAIL (the list is briefly empty), and the splice puts the whole block back after HEAD. In move `2 2 1`, the cut links 1 to 3, and `rest = nxt[1]` is now 3, so 2 goes back between 1 and 3. Both moves leave every arrow as it was. The output `2 3 1` matches.

### A picture of one move

Here are the arrows of move `2 3 5` on `1 2 3 4 5 6`, drawn as `x <-> y` for "x and y point at each other". Only the links marked with `*` are new.

```text
before:  HEAD <-> 1 <-> 2 <-> 3 <-> 4 <-> 5 <-> 6 <-> TAIL
cut:     HEAD <-> 1 <-*-> 4 <-> 5 <-> 6 <-> TAIL       block: 2 <-> 3
splice:  HEAD <-> 1 <-> 4 <-> 5 <-*-> 2 <-> 3 <-*-> 6 <-> TAIL
```

Three new links, two arrows each: six writes. The link `2 <-> 3` inside the block was never touched.

### Why the block's inside arrows can stay

It is worth convincing yourself that touching only six arrows is enough. Every act has two arrows. Which acts have a different neighbour after the move?

- Inside the block, act `x` (not `a`, not `b`) has the same left and right neighbours as before, because the block keeps its order. Its arrows are still right.
- `a` keeps its right neighbour (inside the block, or `b` itself when `a = b`) but gets a new left neighbour, `c`. So only `prv[a]` changes.
- `b` keeps its left neighbour but gets a new right neighbour, `rest`. So only `nxt[b]` changes.
- `before` and `after` become neighbours of each other: `nxt[before]` and `prv[after]` change.
- `c` gets `a` on its right, and `rest` gets `b` on its left: `nxt[c]` and `prv[rest]` change.

Every other act keeps both neighbours. So exactly these six arrows change, and they are the six we write. That is the whole proof.

One special case deserves a look: what if `c` is `before`, the act right before `a`? Then after the cut, `rest = nxt[c]` is `after`, and the splice puts the block back between `before` and `after`, where it was. The six writes restore the six arrows to their old values. And what if `c` is `after`? Then the block moves one act to the right, and `rest` is the act after `after`. Both cases follow from the same six lines; no `if` is needed.

### Real nodes, and `std::list::splice`

With real node objects the move is the same six assignments, on `prev` and `next` fields. To find "node `a`" in O(1) you keep an array `node[k]` of pointers, filled once at the start; moves never create or destroy nodes, so the pointers stay valid for the whole run.

C++ has this move built in. If `order` is a `std::list<int>` and `it[k]` is an iterator to act `k`, then

```cpp
order.splice(std::next(it[c]), order, it[a], std::next(it[b]));
```

moves the range `[a, b]` to just before the element after `c`, that is, right after `c`, in O(1). (For `c = 0`, use `order.begin()` as the position.) Iterators to the moved elements **stay valid**: splicing re-links nodes, it does not copy them. That is the property the lesson calls iterator stability, and it is why `it[k]` can be filled once and trusted forever. One warning: this form of `splice` is O(1) only within the same list; moving a range **between** two different lists costs O(length) in many library versions, because the size has to be recounted.

Java's `LinkedList` has no splice. Removing a range and adding it back costs O(length) there, and finding a node by value costs O(n). That is why a solution in Java (and in Python, and in C) builds its own list from arrays, as ours does.

### Wrong turns

A wrong turn worth seeing: the splice with one `prev` missing.

```cpp
nxt[c] = a;
prv[a] = c;
nxt[b] = rest;
// forgot: prv[rest] = b;
```

This is the kind of bug that hides. The printed order follows `next` arrows only, and they are all right, so a single move prints correctly. But `prv[rest]` still says `c`. If a later move starts its block at `rest`, it reads `before = prv[rest] = c`, which is wrong, and cuts the list in the wrong place: acts get lost or repeated. Take the edge test with the moves `2 3 5`, `4 4 6`, `6 7 0`, `1 5 0` on 7 acts. The first move leaves `prv[6] = 5`, although act 3 now sits before act 6. The third move starts its block at act 6, reads `before = 5` instead of 3, and links 5 straight to TAIL: acts 2 and 3 fall out of the list. The wrong program ends up printing `1 5` instead of `1 5 6 4 7 2 3`. **Lesson: in a doubly list, every link is two arrows; write them in pairs, and count that you wrote an even number.**

A second wrong turn reads `c = 0` as "the end of the show". The code works, every arrow is consistent, and the answer is wrong whenever a block goes to the front. On the first sample, `4 4 0` would send act 4 to the end. **Lesson: when a value means "nothing" or "the start", read the statement; it is not always the same as "the end".**

A third wrong turn puts the block **before** `c`. That is a natural slip if you think "insert at `c`" instead of "insert after `c`". Every move with `c > 0` lands one act too early. On the second sample, `1 1 3` would give `2 1 3` instead of `2 3 1`.

The fourth is the array brute force: correct, but `O(n)` per move.

### The order of the six writes

Can the six writes go in any order? Almost. The rule is: **read what you need before you overwrite it.**

- `before = prv[a]` and `after = nxt[b]` must be read before we write `prv[a]` and `nxt[b]`.
- `rest = nxt[c]` must be read **after** the cut (see the note above) and before we write `nxt[c]`.

Our order, cut first and then splice with `rest` read in between, satisfies both. A different order can also work, but it is easy to get wrong in the "no change" cases, where `c` is `before` and `rest` is `a` before the cut.

### The rule that must stay true

After every move, the list must still be one clean chain: walking `next` from HEAD visits all `n` acts and reaches TAIL, and walking `prev` from TAIL visits the same acts in reverse. A cheap way to debug a splice on small tests is to check exactly that after each move: walk both ways, compare, and count `n` acts. The "forgotten `prev`" bug fails this check right after the move that causes it, long before the printed order goes wrong.

### How the tests catch each mistake

The anti tests have `10^5` acts and `4 · 10^4` moves, so searching the array costs billions of steps. Tests in "chain" style start the next block at the act that the last move left right after its block, which is exactly the act whose `prev` a careless splice forgets; that makes the missing-`prev` bug show at once instead of by luck. Many moves use `c = 0`, which catches "0 means the end", and almost every move has `c > 0`, which catches "before `c`". Tests where `c` is the act right before `a` check the "no change" move, and tests that send blocks to the end check that the TAIL sentinel is used correctly.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is HEAD node 0 and TAIL node `n + 1`, so `c = 0` means "after HEAD"? Yes.
- Does the start state link `0 → 1 → 2 → ... → n → n + 1` both ways? Yes.
- Do we read `before` and `after` before the cut, and `rest` after it? Yes.
- Do we write all six arrows: `nxt[before]`, `prv[after]`, `nxt[c]`, `prv[a]`, `nxt[b]`, `prv[rest]`? Yes.
- Does the final walk start at `nxt[0]` and stop at TAIL? Yes.
- Do the arrays have room for `n + 2` nodes? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking. All five versions build the start state with one loop, `prv[k] = k - 1` and `nxt[k] = k + 1`, and then fix `nxt[TAIL] = -1`; the value of `prv[HEAD]` is never read.

## Testing / Reflection

Let's watch the code on the first sample, move by move: each frame shows the two acts that the cut joins and the two acts the block is spliced between.

[[visual:acts-dry-run]]

### What is the time complexity?

Setting up the list is `O(n)`. Each move is six reads and six writes: `O(1)`, whatever the block length. The final walk is `O(n)`. The time complexity is `O(n + m)`, about `1.4 · 10^5` steps, against `O(n · m)` for the array, about `4 · 10^9`. In practice the list version finishes in a few milliseconds in C++ and well under a second in Python; most of its time is spent reading the input.

### What is the space complexity?

Two arrays of size `n + 2`: `O(n)`.

### Interesting observations

- The cost of a move does not depend on the block length. A block of `10^5` acts moves as fast as a block of one.
- This is exactly what `std::list::splice` in C++ does: it moves a range of nodes from one place to another in O(1) (when the range is in the same list). Java's `LinkedList` has no such method, which is one reason people write their own lists.
- With the block named by **positions** ("move positions 3 to 5"), a list would have to walk to find the nodes, and the problem would need a different structure (a rope or an implicit treap) to stay fast.
- The sentinels with ids `0` and `n + 1` make the arrays look exactly like the input numbering: act `k` is index `k`.
- A move can be undone by another move of the same block. That is a nice self-test: apply a random move, undo it, and check that the arrays are exactly as before.

### Common mistakes

- Forgetting one of the six writes, usually a `prev`.
- Reading `rest = nxt[c]` before the cut, which breaks the "no change" move.
- Treating `c = 0` as the end, or as "no move".
- Putting the block before `c`.
- Printing with a loop that follows `prev` from TAIL but building only `next` correctly, or the other way round.
- Searching for `a`, `b` or `c` in an array: correct, but too slow.
- Starting the arrays without the sentinels, so that `prv[1]` or `nxt[n]` is `-1` and the first move at an end writes to index `-1`.
- Walking the block from `a` to `b` on every move "to be safe": correct, but it turns an O(1) move into O(length), which our limit on the total length happens to allow, and an interviewer will notice.

### Edge cases our tests check

One act, two acts swapped both ways, the whole show as a block, moves that change nothing, blocks sent to the very end, a block that starts at the act the previous move left after its block, suffixes moved to the front, single acts hopping around, and `4 · 10^4` moves on `10^5` acts.

### Interview follow-ups

- "Also reverse the block when you move it." Then every arrow inside the block changes: O(length). With a "reversed" flag per block you can be lazy, but that needs a different structure.
- "Undo the last move." Store `(a, b, before)` for each move; undo moves the block `a..b` back after `before`. Still O(1).
- "Answer 'which act is at position k?' between moves." A list has to walk; with many such questions, use a balanced tree with sizes (an order-statistics tree or an implicit treap) instead.
- "Move a block from one list to another (two stages)." The same six writes; `c` and `rest` just live in the other list.
- "Print the order after every move." That is `O(n)` per move, `O(n · m)` in total, no matter how the moves are done; the output itself would be too large here. A good interviewer question back is "do you need the whole order, or only some positions?"
- "Check that each move is valid (`a` before `b`, `c` outside the block)." That needs a walk from `a` to `b`, O(block length); our input checker does exactly that, which is why the total block length is limited.

**Reflection: when a block keeps its inside order, a doubly list can move it in O(1) by rewriting only the arrows at its two edges and at its new home; write every link as a pair of arrows, and read each arrow before you overwrite it.**
