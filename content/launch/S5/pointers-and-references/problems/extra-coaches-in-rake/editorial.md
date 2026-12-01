## Problem

**A rake of `n` coaches is given as a chain: `h` is the first coach and `next[i]` is the coach behind coach `i` (`0` = none). Add `q` extra coaches one by one: coach `n + k` goes right behind coach `x_k`, or right behind the engine when `x_k = 0`. Print the rake from the engine to the end.**

```text
Input                 Output
4 4                   6 2 4 5 7 1 3 8
2
3 4 0 1
4 0 5 3
```

The rake starts as `2 4 1 3`. Coach 5 goes behind coach 4, coach 6 goes to the front, coach 7 goes behind coach 5 (an extra coach), and coach 8 goes behind coach 3, the last one.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is "is `x` the number of a coach, or its place in the rake?" The two answers give two different programs.

Let's break the statement into its **key parts**:

- The rake is a **chain of links**, not an array in order. `h` is the first coach, and `next[i]` tells us who stands behind coach `i`.
- Coach numbers are **names**, not places. Coach `1` can stand anywhere. This is important.
- Every order adds **one new coach**, and its number is known: the `k`-th order adds coach `n + k`.
- `x ≥ 1` means "**right behind coach number `x`**". `x = 0` means "**at the front**", so the first coach changes.
- We print **coach numbers** in rake order, once, after all orders.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int insertAfter(vector<int>& nxt, int head, int x, int c) {
    // x == 0: c becomes the first coach
    // x >= 1: c goes between x and the coach behind x
    // return the first coach after the change
}
```

We don't know every line yet. But we know what goes in (the links, the current first coach, the order and the new coach) and what comes out (the new first coach). The links themselves change inside `nxt`.

### Questions about the input

- Can the rake be empty at the start? **No.** `n ≥ 1`.
- Is the order of coaches `1, 2, 3, …`? **No.** It is whatever the chain says.
- Can `x` be an extra coach that was added earlier? **Yes.** Sample 1 adds coach 7 behind coach 5.
- Can two orders name the same `x`? **Yes.** Sample 2 does it.
- Can `x` be the last coach? **Yes.** Then the new coach becomes the last coach.
- How big? **Up to `5 · 10^4` coaches and `5 · 10^4` orders.**

### Questions about the output

- How many numbers do we print? **Exactly `n + q`**: nobody ever leaves the rake.
- Can two different outputs be correct? **No.** Every order has one fixed place for the new coach.
- What if many coaches are added behind the same `x`? **The newest one ends up nearest to `x`**, because each new coach goes *right* behind `x`, in front of the older extras.

> **Note:** These questions look small, but one different answer changes the solution. If `x` were a place, we would have to walk `x` steps for every order. Because `x` is a number, we can jump to coach `x` in `O(1)` through the array.

### Choosing what to store

The input already gives us the links as an array. That is exactly the **array pool** from the lesson: coach `i` is "node `i`", and `nxt[i]` plays the role of `node->next`. The value `0` plays the role of `nullptr`, which is why coach numbers start at 1.

The extra coaches need room too. The last coach number is `n + q`, so we make `nxt` of size `n + q + 1` right at the start and never grow it. A new coach `c` is just the index `c`; nothing has to be allocated with `new`.

If you prefer real nodes, keep an array `node[1 … n + q]` of pointers (or references), so that coach number `x` leads to its node in `O(1)`. Without that array you would have to search for coach `x` every time.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
rake: 1          order: 0       ->  2 1
rake: 1          order: 1       ->  1 2
```

**Why this example?** It is the smallest possible case, and it shows the two kinds of orders side by side. With `x = 0` the first coach changes. With `x = 1` the new coach becomes the last.

```text
rake: 3 2 1      orders: 1 1    ->  3 2 1 5 4
```

**Why this example?** It is the second sample. Coach 1 is the **last** coach here, not the first. And two coaches go behind the same coach, so the newer coach 5 lands between 1 and 4.

```text
rake: 2 4 1 3    orders: 4 0 5 3  ->  6 2 4 5 7 1 3 8
```

**Why this example?** It is the first sample. It has an order in the middle, an order at the front, an order behind an extra coach and an order at the very end. Every case of the problem appears once. We will use it for the hand run.

Some observations:

- Adding a coach never moves any other coach. Only **links** change.
- Behind coach `x` there is exactly one link out of `x`. Putting `c` behind `x` means that link must now lead to `c`, and `c` must lead to whoever was behind `x` before.
- At the front, `head` plays the role of "the link out of the engine".
- So every order changes **exactly two links**: that is `O(1)` work, if we can find coach `x` in `O(1)`.

### Brute force

The most direct idea: turn the chain into a plain list in rake order, and use the list's own insert.

```python
train = []
cur = head
while cur != 0:
    train.append(cur)
    cur = nxt[cur]
for k in range(1, q + 1):
    x = xs[k - 1]
    if x == 0:
        train.insert(0, n + k)
    else:
        train.insert(train.index(x) + 1, n + k)
```

It is correct and very easy to check, so it makes a good **checker** for small tests. But both `train.index(x)` and `train.insert(...)` cost up to the length of the list. With `10^5` coaches at the end and `5 · 10^4` orders, that is billions of steps in the worst case: `O(n · q)`.

Here is a complexity check. Can we do better?

- `O(n + q)` means `O(1)` per order plus one walk at the end to print. The output itself has `n + q` numbers, so we cannot do better than that.
- To get `O(1)` per order, we must not search for `x` and must not shift anything. A chain of links does neither: coach `x` is the index `x`, and inserting changes two links only.

So `O(n + q)` is the target.

### Optimal

Let's do one insert by hand with boxes and arrows. The rake is `2 4 1 3`, and coach 5 goes behind coach 4.

```text
before:   head -> [2] -> [4] -> [1] -> [3] -> 0
                         [5] -> 0
```

Coach 4 points to coach 1. We want `4 -> 5 -> 1`. Two links must change:

1. `nxt[5]` must become `1`, the coach that was behind 4. That is `nxt[5] = nxt[4]`.
2. `nxt[4]` must become `5`. That is `nxt[4] = 5`.

```text
after:    head -> [2] -> [4] -> [5] -> [1] -> [3] -> 0
```

Now the **order** of the two lines. Line 1 reads `nxt[4]`. Line 2 writes `nxt[4]`. If we write first, line 1 reads the new value 5, and `nxt[5] = 5`: coach 5 points to itself, and the arrow to coach 1 is gone forever. So **read the old link before you overwrite it**: line 1 first, then line 2.

The front is the same picture, with `head` in the place of `nxt[x]`:

```python
nxt[c] = head   # c takes over the old first coach
head = c        # then the engine points to c
```

Again, if `head = c` runs first, `nxt[c] = head` makes `c` point to itself.

Here is the whole function:

```python
def insert_after(nxt, head, x, c):
    if x == 0:
        nxt[c] = head
        head = c
    else:
        nxt[c] = nxt[x]
        nxt[x] = c
    return head
```

Why does it **return** `head`? In Python, Java and C, `head` inside the function is a **copy** of the caller's value. The lesson showed this with references: moving the parameter does not move the caller's variable. So the function returns the new first coach and the caller writes `head = insert_after(nxt, head, x, c)`. In C++ you could also take `int& head`; returning it works in every language, so we use that.

Let's run the first sample by hand, from the first order. At the start `head = 2`, and the links are `nxt[1] = 3`, `nxt[2] = 4`, `nxt[3] = 0`, `nxt[4] = 1`.

```text
order  c  x  line 1              line 2          rake after
1      5  4  nxt[5] = nxt[4] = 1  nxt[4] = 5     2 4 5 1 3
2      6  0  nxt[6] = head = 2    head = 6       6 2 4 5 1 3
3      7  5  nxt[7] = nxt[5] = 1  nxt[5] = 7     6 2 4 5 7 1 3
4      8  3  nxt[8] = nxt[3] = 0  nxt[3] = 8     6 2 4 5 7 1 3 8
```

Then one walk: `cur = head = 6`, then `nxt[6] = 2`, `nxt[2] = 4`, `nxt[4] = 5`, `nxt[5] = 7`, `nxt[7] = 1`, `nxt[1] = 3`, `nxt[3] = 8`, `nxt[8] = 0`, stop. The output `6 2 4 5 7 1 3 8` matches.

Look at order 4: coach 3 was the last coach, so `nxt[3] = 0`, and the new coach 8 takes over that `0`. We did not need a special case for "insert at the end": copying the `0` is exactly right. This is a nice property of the two-line insert: the end of the chain is handled for free.

Now the second sample, where the same coach is named twice. `head = 3`, `nxt[3] = 2`, `nxt[2] = 1`, `nxt[1] = 0`.

```text
order  c  x  line 1              line 2          rake after
1      4  1  nxt[4] = nxt[1] = 0  nxt[1] = 4     3 2 1 4
2      5  1  nxt[5] = nxt[1] = 4  nxt[1] = 5     3 2 1 5 4
```

In order 2, `nxt[1]` is already 4, so coach 5 takes over coach 4. The newer coach sits between coach 1 and the older extra, as the statement says.

> **Note:** "Read before you overwrite" is the one rule behind almost every linked-list bug. Whenever a line writes a link, ask: "Does any later line still need the old value of this link?" If yes, save it first or reorder the lines.

Why is the method always right? Before every order, the links describe the current rake as one chain from `head` to `0`, with every coach once. An order cuts one link (the one out of `x`, or `head`) and puts `c` into the cut: the part in front of the cut still leads to `x`, `x` now leads to `c`, and `c` leads to the part that was behind the cut. Nothing else changes, so the chain is still one chain with every coach once, now with `c` in its right place. After all orders, the walk from `head` prints the final rake.

Now some wrong turns worth seeing.

**Wrong turn 1: the lines in the other order.**

```cpp
nxt[x] = c;
nxt[c] = nxt[x];   // reads c, not the old follower
```

On the first sample, order 1 makes `nxt[4] = 5` and then `nxt[5] = 5`. The walk goes `2 4 5 5 5 …` forever. A program that prints exactly `n + q` numbers does not hang, but it prints the wrong numbers. **Lesson: a link you overwrite is gone. Read it first.**

**Wrong turn 2: moving `head` only inside the function.** A function that does `nxt[c] = head; head = c;` and returns nothing changes its own copy of `head`. The caller still starts the walk at coach 2, and coach 6 is never printed. Worse, coach 7 in a later order could hang behind coach 6 and be lost with it. **Lesson: assigning to a parameter moves only the copy. Return the new head, or pass it by reference.**

**Wrong turn 3: reading `x` as a place.** "Put the coach behind the 4th coach" is a different order from "put the coach behind coach 4". On the second sample, place 1 is coach 3, so a place-based program prints `3 5 4 2 1`. It also gets slow: finding the `x`-th coach means walking `x` links for every order. **Lesson: when a node has a number, that number is its address. Jump to it; do not count.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `nxt` big enough for every extra coach, size `n + q + 1`? Yes.
- In both branches, does the line that **reads** the old link run **before** the line that writes it? Yes.
- Does the function return `head`, and does the caller store it? Yes.
- Is `x` used as an index directly, with no walk? Yes.
- Is the output built once and printed at the end? Yes. Up to `10^5` numbers is a lot of small prints in some languages.

The C and JavaScript versions are the same function on an `int` array.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one order changing two links, and then the walk from the engine.

[[visual:rake-dry-run]]

### What is the time complexity?

Each order runs two assignments, so all orders together cost `O(q)`. Reading the input is `O(n + q)`, and the final walk visits each of the `n + q` coaches once. The time complexity is `O(n + q)`: about `2 · 10^5` simple steps at most.

### What is the space complexity?

The array `nxt` has `n + q + 1` places, so `O(n + q)`. The output also has `n + q` numbers. Apart from that we use a few variables.

### Interesting observations

- The insert never looks at the coaches in front of `x`. That is the big gift of a chain: you can change the middle without touching the rest. In an array, inserting in the middle shifts everything behind it.
- The price of a chain is that you cannot say "the 4th coach" in `O(1)`. Here the problem gives us coach **numbers**, and the pool array turns a number into a node at once. With a real pointer list, you would keep a `node[]` array for the same reason.
- The end of the rake needs no special case, but the front does. That is because the front has no coach in front of it whose link we can change; `head` is the link. In the next chapter we will meet the **dummy node**, a fake coach right behind the engine that makes the front look like the middle.
- If many orders name the same coach `x`, the extras come out in reverse order of arrival. That is the same thing that happens when you add many nodes at the front of a list: each new one goes nearest to the start.

### Common mistakes

- Writing `nxt[x] = c` before `nxt[c] = nxt[x]`: the new coach points to itself.
- Doing `head = c` before `nxt[c] = head` at the front: same bug.
- Moving `head` inside a function and not returning it.
- Treating `x` as a place and walking `x` steps.
- Making `nxt` of size `n + 1` only: the extra coaches write past the end.

### Testing against the brute force

The list-based brute force is a perfect partner for a **stress test**. Generate a random small rake (a shuffled order of `1 … n` turned into links), random orders (sometimes `0`, sometimes an extra coach), run both programs and compare. Shuffled orders matter: if the rake is always `1, 2, 3, …`, the place-based mistake passes, because then the coach numbered `x` really is the `x`-th coach. A good generator breaks the coincidences that hide bugs.

### Edge cases our tests check

One coach with an order at the front and an order at the end, a rake where coach 1 is last, every order at the front, every order behind the current last coach, three orders behind the same coach, orders behind extra coaches, and full-size tests with `5 · 10^4` coaches and `5 · 10^4` orders, one of them with the rake in order `1 … n`.

### Interview follow-ups

- "Now insert **before** coach `x`." With only `next` links you cannot go back, so you need the coach in front of `x`. Either keep a `prev[]` array as well (a doubly linked list, later in this module) or find it by walking.
- "Now also remove coach `x`." Removing needs the coach in front of `x` for the same reason; with a `prev[]` array it is two link changes again.
- "Do it with real pointers." Keep `Node* node[n + q + 1]`, make each node with `new`, and the same two lines become `c->next = x->next; x->next = c;`.

**Reflection: inserting into a chain is two link changes, and their order is the whole problem: read the old link, then overwrite it, and return the head when the front can change.**
