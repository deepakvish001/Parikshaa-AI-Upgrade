## Problem

**A pile of boxes changes only at the top: `add w` puts a box on top and `sell` takes the top box. Answer `light`, the lightest weight in the pile and how many boxes have it, in O(1).**

```text
Input      Output
11         3 1
add 5      3 2
add 3      3
light      3 1
add 3      3
light      5 1
sell       5
light      EMPTY
sell
light
sell
sell
```

After 5 and 3, the lightest is 3, once. A second 3 makes the count 2. Selling both 3s brings the lightest back to 5. The last `sell` finds no box.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here they are: "what if two boxes have the same lightest weight?" (count them all), "what if the pile is empty?" (print `EMPTY`), and "how fast must `light` be?" (O(1), no walking through the pile).

Let's break the statement into its **key parts**:

- The pile is a **stack**: only the top box can be added or taken.
- `light` asks for **two** numbers: the smallest weight, and the **number of boxes** with that weight.
- After a `sell`, the answer must be right for the **smaller** pile. If the lightest box was sold, an older, heavier lightest weight must come back.
- Every command must be **O(1)**.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void addBox(int w);              // put a box on top
int sellBox();                   // weight of the top box, or -1
pair<int, int> lightest();       // {lightest weight, count}, or {-1, 0}
```

We don't know every line yet. But we know `lightest` may not look at more than a fixed number of values.

### Questions about the input

- Can a weight repeat? **Yes**, often. That is the reason for the count.
- Can `sell` or `light` come on an empty pile? **Yes**, even as the first command.
- How tall can the pile get? **Up to `5 · 10^4` boxes.**
- Can the pile become empty and then grow again? **Yes**, many times.

### Questions about the output

- Does `add` print anything? **No.**
- What does `light` print? **Two numbers**, the lightest weight and its count, with one space between.
- What do `sell` and `light` print on an empty pile? **`EMPTY`.**

### What exactly must `light` know?

Let's think about what information the answer depends on. The answer to `light` depends on **every** box in the pile, not only the top one. So at first it looks like we must look at every box. The way out is to notice **when** that information can change. A box below the top cannot be sold, cannot change its weight, and cannot move. Only two things ever happen to the pile: a box appears on top, or the top box disappears. If we keep an answer that was correct for the pile "up to this box", it stays correct until this box is sold. This is the key idea of the whole problem, and of every "stack with a summary" design.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write the pile bottom to top.

```text
add 2, add 9, add 1, light, sell, light   ->  1 1, 1, 2 1
```

**Why this example?** The lightest box is on top and gets sold. Afterwards the answer must be the **old** lightest weight 2. Whatever we store must let us go back to an earlier answer.

```text
add 4, add 4, add 4, light, sell, light, sell, light   ->  4 3, 4, 4 2, 4, 4 1
```

**Why this example?** Only ties. The lightest weight never changes, but its count goes 3, 2, 1. A plan that keeps only "the lightest weight" cannot answer this.

```text
add 3, add 5, add 3, sell, light   ->  3, 3 1
```

**Why this example?** The two 3s are not next to each other; a 5 sits between them. The count must still be 2 before the sell and 1 after it.

We will use the first sample for the hand run: it has a new lightest, a tie, and a sell that brings back an older lightest.

Some observations:

- A pile changes only at the **top**. So while a box is in the pile, every box **below** it stays exactly the same.
- That means "the lightest weight among this box and all boxes below it" is **fixed** for as long as this box stays. We can work it out **once**, when the box is added.
- The same is true for "how many of these boxes have that weight".
- And when the top box is sold, the box below becomes the top, and its stored values are exactly right for the new pile, because the new pile **is** "that box and everything below it".

### Brute force

Keep only the weights. For `light`, walk through the whole pile:

```python
m, c = pile[0], 0
for w in pile:
    if w < m:
        m, c = w, 1
    elif w == m:
        c += 1
```

It is correct. But each `light` costs `O(n)` for a pile of `n` boxes. Our tests build a pile of `2.5 · 10^4` boxes and then ask `light` `2.5 · 10^4` times. That is about `6 · 10^8` steps, far too slow in Python and wasteful in any language.

What does the brute force waste? Between two `light` commands, often nothing below the top has changed, yet we look at every box again.

### Optimal

Store **three** values with every box, in three parallel stacks:

- `wts[i]`: the weight of box `i`;
- `mins[i]`: the lightest weight among boxes `0 … i`;
- `cnts[i]`: how many of boxes `0 … i` have that lightest weight.

When we **add** a box of weight `w`, we only need the top entry (the box just below):

- the pile is empty, or `w < mins[top]`: the new box is the new lightest, alone. Store `(w, w, 1)`.
- `w == mins[top]`: a tie. Store `(w, w, cnts[top] + 1)`.
- `w > mins[top]`: nothing changes. Store `(w, mins[top], cnts[top])`.

When we **sell**, pop all three stacks. Nothing else: the new top already holds the right values.

For **light**, read `mins[top]` and `cnts[top]`.

```python
def add_box(w):
    if not wts or w < mins[-1]:
        mn, cnt = w, 1
    elif w == mins[-1]:
        mn, cnt = w, cnts[-1] + 1
    else:
        mn, cnt = mins[-1], cnts[-1]
    wts.append(w)
    mins.append(mn)
    cnts.append(cnt)
```

Let's run the first sample by hand. Each entry is written `(w, mn, cnt)`, bottom to top.

```text
add 5    pile empty          -> push (5, 5, 1)    pile: (5,5,1)
add 3    3 < 5               -> push (3, 3, 1)    pile: (5,5,1) (3,3,1)
light    top says 3, 1                            print 3 1
add 3    3 == 3              -> push (3, 3, 2)    pile: (5,5,1) (3,3,1) (3,3,2)
light    top says 3, 2                            print 3 2
sell     pop (3,3,2)                              print 3
light    top (3,3,1) says 3, 1                    print 3 1
sell     pop (3,3,1)                              print 3
light    top (5,5,1) says 5, 1                    print 5 1
sell     pop (5,5,1)                              print 5
sell     pile empty                               print EMPTY
```

Look at the second-to-last `light`. The lightest box was sold, and we did not search for the new lightest. The entry `(5, 5, 1)` had stored it since the very first command.

#### Why the stored values stay right

Take any entry `i`. Its values describe boxes `0 … i`. Those boxes change only if one of them is sold, and box `i` is sold before any box below it. So as long as entry `i` exists, its values describe exactly the boxes they were made for. When entry `i` is the top, boxes `0 … i` are the whole pile, so the top entry answers `light` for the whole pile. That is all we need.

#### Why the count rule is right

When box `w` is added on top of entry `t`:

- If `w < mins[t]`, no box below is as light as `w`, so `w` is the lightest and it appears once.
- If `w == mins[t]`, the boxes below hold `cnts[t]` boxes of that weight, and the new box is one more.
- If `w > mins[t]`, the new box does not touch the lightest weight or its count.

#### The second sample, traced

The second sample starts with a `light` on an empty pile and has the lightest weight three times, with a heavier box between the copies.

```text
light    pile empty                               print EMPTY
add 8    pile empty          -> push (8, 8, 1)
add 2    2 < 8               -> push (2, 2, 1)
add 9    9 > 2               -> push (9, 2, 1)
add 2    2 == 2              -> push (2, 2, 2)
add 2    2 == 2              -> push (2, 2, 3)
light    top says 2, 3                            print 2 3
sell     pop (2,2,3)                              print 2
sell     pop (2,2,2)                              print 2
light    top (9,2,1) says 2, 1                    print 2 1
sell     pop (9,2,1)                              print 9
light    top (2,2,1) says 2, 1                    print 2 1
sell     pop (2,2,1)                              print 2
light    top (8,8,1) says 8, 1                    print 8 1
```

Two things to notice. First, the box of weight 9 stores `(9, 2, 1)`: it is not light itself, but it **remembers** that one box of weight 2 lies below it. Second, selling the 9 changes nothing about the answer, and the stored values show that without any search.

#### A version that saves memory

Most boxes do not change the lightest weight. We can keep a second stack only for the moments when it changes, with a count in each entry:

```python
def add_box(w):
    wts.append(w)
    if not lo or w < lo[-1][0]:
        lo.append([w, 1])
    elif w == lo[-1][0]:
        lo[-1][1] += 1


def sell_box():
    w = wts.pop()
    if w == lo[-1][0]:
        lo[-1][1] -= 1
        if lo[-1][1] == 0:
            lo.pop()
    return w
```

`light` reads `lo[-1]`. This is still O(1) per command. The price is more care: a tie must bump the count, the count must go down on every sell of that weight, and the entry leaves only when its count reaches 0. Our main solution stores three values per box because it has no such special cases, and the trace is easier to read.

### Wrong turns worth seeing

**One lightest weight for the whole pile.** Keep `curMin` and `cnt`. On `add`, update them; on `sell` of a box of weight `curMin`, do `cnt--`. Fine until `cnt` reaches 0: then the lightest box is gone, and the program has no idea what the next lightest is. With `add 2, add 9, add 1, sell, light`, it still prints `1` (with count 0), but the answer is `2 1`. **Lesson: a single variable remembers the present; a stack of answers remembers the past, and a pop goes back to the past.**

**A second stack of minimums with a strict `<`.** The lesson's second design keeps a `mins` stack and pushes `w` only when it is smaller than the top. With ties, a repeated lightest weight is then pushed only once, so after one of the two 3s is sold, the stack forgets the other one. The counting version of this bug is the same: a tie must create a new entry, or bump the count.

**A count that is never lowered.** In the memory-saving version above, a common slip is to pop the `lo` entry as soon as a box of that weight is sold. With two boxes of weight 3, the first sell would then drop the 3 entirely, and `light` would report the next heavier weight while a 3 is still in the pile. **Lesson: every tie must be undone one at a time, in the same order it was added.**

**Selling from an empty pile.** In C++, `back()` or `top()` on an empty container is **undefined behaviour**. In Java, `ArrayDeque.pop()` on an empty deque throws `NoSuchElementException`. The first command can already be `sell`. **Lesson: check `empty()` before every pop and every look at the top.**

> **Note:** You may see the min stack written with pairs `(value, min so far)` instead of three arrays. It is the same idea. Here we use three arrays because then each one is a plain integer array, which is fast in every language and easy to draw.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `add` look only at the **top** entry? Yes.
- Is a **tie** handled by `cnt + 1`, and a **new lightest** by `cnt = 1`? Yes.
- Does `sell` pop **all three** stacks together? Yes.
- Do `sell` and `light` check for an **empty** pile first? Yes.
- Are weights within `int`? Yes, at most `10^9`, and counts at most `5 · 10^4`.

In C++ the three stacks are `vector<int>`; in Java and C they are plain `int` arrays of size `5 · 10^4` with one shared `sz`; in Python and JavaScript they are lists. `lightest` returns a pair in C++, an `int[]` or `null` in Java, and writes through two pointers in C.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each `add` writes one entry, and each `light` only reads the top one.

[[visual:laddoo-lightest-dry-run]]

### What is the time complexity?

`add` does one comparison and three pushes, `sell` does three pops, and `light` does two reads. Every command is `O(1)`, so the time complexity is `O(q)` for all commands.

### What is the space complexity?

Three numbers per box, so `O(n)` for a pile of `n` boxes, at most `3 · 5 · 10^4` integers.

### Interesting observations

- We pay a little memory to save a lot of time: three numbers per box instead of one, and every `light` drops from `O(n)` to `O(1)`.
- The same trick works for any "summary" of the boxes from the bottom up to the top that can be built from the summary below plus one new box: the largest weight, the total weight, the number of boxes over 500 grams.
- It does **not** work for a queue, where boxes leave from the bottom. Then the boxes below an entry do change, and the stored summary goes stale.
- The `mins` array never increases from bottom to top. The lightest weight can only stay or drop as the pile grows.
- A box heavier than the lightest just copies the entry below it. In a pile whose bottom box is the lightest and has no ties, every entry above it holds the same `(mn, cnt)`, and that is fine: each entry is built from one other entry only.
- Selling is the cheapest command of all. It does no thinking, because all the thinking was done when the box was added. This "pay at push time" pattern returns in monotonic stacks later in this module.

### A bigger sanity check

Before trusting the code, it helps to check one property by hand on any trace: reading `mins` from the bottom up, the values never go up, and `cnts` restarts at 1 exactly where `mins` drops. In the second sample, `mins` is `8, 2, 2, 2, 2` and `cnts` is `1, 1, 1, 2, 3`: the drop from 8 to 2 restarts the count, the 9 copies it, and each tie adds one. If your own trace breaks this pattern, the add rule has a bug.

### Common mistakes

- One global minimum: it cannot come back after a sell.
- Ignoring ties: printing a count of 1 when two boxes share the lightest weight.
- Copying the count when `w < mn` instead of resetting it to 1.
- Popping only `wts` and forgetting `mins` and `cnts`, so the three stacks get out of step.
- Scanning the pile in `light`.
- Popping an empty pile.

### How the tests catch each wrong idea

- The **scan** fails the `tall` test: `2.5 · 10^4` adds, then `2.5 · 10^4` lights.
- The **global minimum** fails as soon as the lightest box is sold while heavier boxes stay, which the `drain` tests do again and again with many ties.
- The **unchecked sell** fails on the very first minimal test, a lone `sell`.

### Edge cases our tests check

A `sell` and a `light` on an empty pile, one box, only ties, the lightest box on top and sold, falling weights so every sell changes the answer, ties with a heavier box between them, a pile that empties and grows again, the largest weight `10^9`, and `5 · 10^4` commands.

### Interview follow-ups

- "Also answer the heaviest box." Add `maxs` and its count, built the same way.
- "Do it with less memory." Push to a second stack only when the lightest weight changes, and keep the count in that stack's entry. Most boxes then cost one number.
- "Now boxes are sold from the bottom (a queue)." Build the queue from two stacks, each with its own summaries; the answer combines the tops of both.
- "Support `light k`: the lightest weight among the top `k` boxes only." The stored values describe boxes from the **bottom** up, so they do not help here. That question needs a different structure, which you will meet with sparse tables and segment trees.
- "What if a box can be sold from anywhere in the pile?" Then it is no longer a stack. A balanced search tree or a heap with lazy deletion keeps the lightest weight in `O(log n)`.

**Reflection: a stack never changes below its top, so anything about the lower part can be worked out once and kept. Remembering one answer per level, instead of one answer in total, is what lets a `pop` go back to the right answer for free.**
