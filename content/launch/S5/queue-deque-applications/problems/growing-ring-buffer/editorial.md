## Problem

**A ring buffer that never refuses: when a push finds it full, it doubles its size and copies the items in queue order to the start of the new array. Print every pop, and at the end the size, the front, the number of copies and the raw slots.**

```text
Input    Output
2 8      5
P 5      6
P 6      4 1 2
O        10 7 8 9
P 7
P 8
O
P 9
P 10
```

The last line is the raw array, not the queue. The queue order is `7 8 9 10`, starting at `front = 1`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. A growing buffer has two questions: "when exactly does it grow?" and "where do the old items go?" Here it grows only when a push finds `count == cap`, and the old items go to slots `0` to `count - 1` in queue order.

Let's break the statement into its **key parts**:

- The buffer is a **ring**: `front`, `count`, rear at `(front + count) % cap`.
- A pop **frees** its slot: it prints as `.` at the end.
- A push on a **full** ring first **grows**: new size `2 · cap`, items copied **oldest first** into slots `0, 1, …`, `front = 0`.
- `copies` adds up **how many items** were copied, over all growths.
- At the end we print the **raw** slots, not the queue order.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
vector<int> slots;              // the raw ring, 0 = free slot
int cap_, front_ = 0, cnt = 0;
long long copies = 0;

void grow();          // double the ring, items in queue order from slot 0
void pushItem(int x); // grow if full, then store x at the rear
int popItem();        // remove the oldest, free its slot; -1 if empty
```

We don't know every line yet. But `pushItem` and `popItem` are the ring of the lesson. The only new function is `grow`.

### Questions about the input

- Can `c0` be 1? **Yes.** Then the second push already grows the ring.
- Can a pop come when the ring is empty? **Yes.** Print `EMPTY`, and change nothing.
- How many commands? **Up to `50000`.**

### Questions about the output

- Does the ring ever shrink? **No.** Even if it is empty at the end, `cap` stays as big as it got.
- What is `front` for an empty ring? **Wherever the last pop left it.** Pops move `front` even when they empty the ring.
- Is the last line in queue order? **No**: slot 0 first. That is why the copy order matters so much.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
c0 = 1:  P 1, P 2, P 3   ->  cap 4, front 0, copies 3, slots 1 2 3 .
```

**Why this example?** Two growths in a row: from 1 slot to 2 (copy 1 item), from 2 to 4 (copy 2 items). The copies add up to 3.

```text
c0 = 2:  P 1, P 2, O, P 3, P 4   ->  after P 3: slots [3, 2], front 1
```

**Why this example?** Before the growth, the ring has wrapped: the oldest item, 2, is in slot 1, and the newest, 3, is in slot 0. When `P 4` grows the ring, the copy must start at **slot 1**, so the new ring is `2 3 4 .`, not `3 2 4 .`.

```text
c0 = 3:  P 1, P 2, P 3, O, O, O   ->  cap 3, front 0, copies 0, slots . . .
```

**Why this example?** No growth at all. Three pops move `front` from 0 to 1, 2 and back to 0. An empty ring can have any `front`.

We will use the first sample for the hand run: it has a wrap, a growth after the wrap, and a wrap in the bigger ring.

Some observations:

- The queue order of the stored items is always slots `front, front + 1, …, front + count - 1`, each `% cap`.
- So copying "in queue order" means: new slot `i` gets old slot `(front + i) % cap`, for `i = 0` to `count - 1`.
- After the copy the items are in slots `0` to `count - 1`, so the new `front` must be 0.
- A growth happens only when `count == cap`, so it copies exactly `cap` items.

### Questions about the state

- What do we need to describe the ring at any moment? **Four things**: the array, `cap`, `front` and `count`. The rear is always computed, never stored.
- Do free slots need to be cleared? **Yes**, in this problem, because the last line prints them as `.`. In a real program you would not bother, because nobody reads a free slot.
- After a growth, where is the free space? **All of it is after the items**, slots `count` to `2 · cap - 1`. The new ring starts with no wrap.

### Brute force

The most direct idea: keep the items in a Python list in queue order, and keep `front`, `cap` and `copies` beside it. A push on a full ring adds `len(items)` to `copies`, doubles `cap` and sets `front = 0`. A pop does `items.pop(0)` and moves `front`. At the end, build the raw array by putting `items[i]` in slot `(front + i) % cap`.

```python
if len(items) == cap:       # P x on a full ring
    copies += len(items)
    cap *= 2
    front = 0
items.append(x)
```

It follows the rules without any real ring, which makes it a good independent check. But `pop(0)` shifts the list, so it is `O(n)` per pop. We use it only on small tests.

### Optimal

Build the real ring and add `grow`:

```python
def grow():
    global slots, cap, front, copies
    bigger = [None] * (2 * cap)
    for i in range(count):
        bigger[i] = slots[(front + i) % cap]
    copies += count
    slots = bigger
    cap = 2 * cap
    front = 0
```

- **`pushItem(x)`**: if `count == cap`, call `grow()`. Then write `x` at `(front + count) % cap` and add 1 to `count`.
- **`popItem()`**: if `count == 0`, return `-1`. Otherwise read `slots[front]`, mark that slot free, move `front = (front + 1) % cap`, take 1 from `count`.

Let's run it by hand on the first sample, from index 0:

```text
command  action                                 cap front count  slots       copies
start                                            2    0     0    [. .]         0
P 5      rear 0                                  2    0     1    [5 .]         0
P 6      rear 1                                  2    0     2    [5 6]         0
O        prints 5, frees slot 0                  2    1     1    [. 6]         0
P 7      rear (1+1)%2 = 0: wraps                 2    1     2    [7 6]         0
P 8      full: grow, copy 6 then 7               4    0     2    [6 7 . .]     2
         then rear 2                             4    0     3    [6 7 8 .]     2
O        prints 6, frees slot 0                  4    1     2    [. 7 8 .]     2
P 9      rear 3                                  4    1     3    [. 7 8 9]     2
P 10     rear (1+3)%4 = 0: wraps                 4    1     4    [10 7 8 9]    2
end      prints "4 1 2" and "10 7 8 9"
```

Look at the growth. The old raw array was `[7 6]` with `front = 1`. The copy reads slot 1 first (`6`), then slot 0 (`7`), so the new ring starts `6 7`. That is the queue order. Then `P 10` wraps in the new ring, and the final raw line again does not look like the queue.

> **Note:** "Copy the array" is the natural first thought, and it is wrong here. A ring's array is not in queue order once it has wrapped. Always copy through the ring's own formula, `(front + i) % cap`, and reset `front`.

Now the second sample, with `c0 = 1`:

```text
command  action                          cap front count  slots       copies
start                                     1    0     0    [.]           0
O        empty: EMPTY                     1    0     0    [.]           0
P 1      rear 0                           1    0     1    [1]           0
P 2      full: grow (copy 1), rear 1      2    0     2    [1 2]         1
P 3      full: grow (copy 2), rear 2      4    0     3    [1 2 3 .]     3
O        prints 1, frees slot 0           4    1     2    [. 2 3 .]     3
end      prints "4 1 3" and ". 2 3 ."
```

Here the ring never wraps before a growth, so every copy happens to look like a plain array copy. That is exactly why the first sample matters more: only a wrapped ring shows whether the copy follows the queue order.

**Why is the copy loop right?** Before the growth, the rule of the ring says the queue is slots `front, front + 1, …, front + count - 1`, each `% cap`. The loop puts the `i`-th item of the queue into new slot `i`. So after the loop, the queue is slots `0, 1, …, count - 1` of the new array. With `front = 0` and the new `cap`, the same rule describes the new ring: the next rear is `(0 + count) % (2 · cap) = count`, which is the first free slot. Nothing else needs to change.

A wrong turn worth seeing: copy the raw slots and keep `front`.

```cpp
for (int i = 0; i < cap_; i++) bigger[i] = slots[i];   // raw copy
cap_ = 2 * cap_;                                         // front_ unchanged
```

On the first sample, the old array `[7 6]` becomes `[7 6 . .]` with `front = 1`. The queue is now read as `6`, then slot 2, which is free, and the newest item `8` goes to slot `(1 + 2) % 4 = 3`. The `7` in slot 0 is now **behind** everything, and the next pops come out in the wrong order. **Lesson: a ring's order lives in `front` and `% cap`, not in the array. Any operation that rebuilds the array must follow that order.**

A second wrong turn: grow when `count == cap - 1`, "to keep one slot free". That is a rule from a different ring design (front and rear without a count). Here it doubles the ring one push too early, and `cap`, `copies` and the raw layout all change.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `pushItem` grow **only** when `count == cap`, and **before** writing? Yes.
- Does `grow` copy `slots[(front + i) % cap]` for `i` from 0 to `count - 1`? Yes, using the **old** `cap`, before doubling it.
- Does `grow` set `front = 0`? Yes.
- Does `popItem` mark the slot free? Yes: `None` in Python, `0` in the other languages, because every real item is at least 1.
- Is `copies` 64-bit? It stays below `10^5` here, but `long long` / `long` costs nothing and keeps the habit.

A note on the order of the steps in `grow`: compute the copy with the old `cap`, and only then double `cap`. If you double first, `(front + i) % cap` uses the new size, and for a wrapped ring it reads free slots past the old end of the array, or past the end of the array altogether in C. Keeping the old array and the new array in two different variables until the copy is done avoids the whole problem.

In C, `grow` allocates the new array with `calloc`, so its slots start at 0, which is our "free" mark, and frees the old one after the copy. In Java, `new int[2 * cap]` is also filled with zeros. In Python, `[None] * (2 * cap)` gives free slots directly.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: the ring wraps, a push finds it full, the items are copied in queue order into a ring twice as big, and the bigger ring wraps again.

[[visual:growing-ring-dry-run]]

### What is the time complexity?

A pop is `O(1)`. A push is `O(1)` when the ring is not full. A push that grows copies `cap` items, so one push can cost `O(cap)`. But growths are rare. Suppose the ring grows at sizes `c0, 2c0, 4c0, …, C`. Then all growths together copy `c0 + 2c0 + … + C < 2C` items. And to make the ring grow at size `C`, at least `C` items had to be pushed. So the total copying is less than **2 copies per push**, over the whole run. The time complexity is `O(1)` **amortized** per command and `O(q + cap)` in total, with printing.

This is the same argument as the two-stack queue of the lesson: one push can be slow, but every item is copied only a few times in its life.

Let's put numbers on it for the worst test, `c0 = 1` and `50000` pushes:

| growth at size | items copied | copies so far |
|---|---|---|
| 1 | 1 | 1 |
| 2 | 2 | 3 |
| 4 | 4 | 7 |
| … | … | … |
| 32768 | 32768 | 65535 |

Sixteen growths copy `65535` items in total for `50000` pushes: about 1.3 copies per push. A ring that grew by one slot at a time would copy about `50000 · 50000 / 2 = 1.25 · 10^9` items instead.

### What is the space complexity?

The ring has `cap` slots, and `cap` is less than `2 · (c0 + q)`. During a growth the old and the new array exist together, so the peak is about `3 · cap` slots: `O(c0 + q)`.

### Interesting observations

- This is how real growable containers work: C++ `vector`, Java `ArrayList` and Java `ArrayDeque` all double (or grow by a factor) and copy. `ArrayDeque` is a ring, and when it grows it must copy in queue order, exactly as here.
- Growing by a **factor** is what makes the cost amortized `O(1)`. If the ring grew by a fixed number of slots, say 10 each time, the copies would add up to about `n^2 / 20`, which is `O(n)` per push on average.
- `copies` is always `c0 · (2^k - 1)` after `k` growths. You can check your output with this: in the first sample `2 · (2^1 - 1) = 2`, and in the second sample `1 · (2^2 - 1) = 3`.
- The raw line changes with every detail of the rules. That makes it a strong test: a solution that gets the queue right but the layout wrong still fails.

### The formula for `copies`

After the `k`-th growth the ring has `c0 · 2^k` slots, and the growths copied `c0 + 2c0 + … + 2^(k-1) c0 = c0 · (2^k - 1)` items. So `copies` and `cap` are tied together: `copies = cap - c0`, always, because a growth happens only at `count == cap` and copies exactly `cap` items, whatever the pops did before. Pops can delay a growth, but they cannot change how much it copies. It is a free check for the first of the last two lines: in the first sample `4 - 2 = 2`, and in the second `4 - 1 = 3`. If your output breaks this rule, your growth condition or your copy count is wrong, before you even look at the raw slots.

### How to test your own code

Before you submit, try these small cases by hand:

- `c0 = 1`, then `P 1`, `P 2`, `P 3`: the last two lines must be `4 0 3` and `1 2 3 .`.
- `c0 = 2`, then `P 1`, `P 2`, `O`, `P 3`, `P 4`: the growth must give `2 3 4 .` with `front 0`.
- `c0 = 3`, then three pushes and three pops: `3 0 0` and `. . .`.
- `O` on an empty ring: `EMPTY`, and nothing else changes.

### Where this shows up for real

Java's `ArrayDeque` keeps a ring in an array and makes it bigger when it is full (it doubles while it is small); its source code has a step that copies the two parts of a wrapped ring in the right order, which is our loop written with two block copies. Network cards and logging libraries use growable rings when the amount of data is hard to predict. Python's `deque` takes a different road: it keeps a linked list of fixed-size blocks, so it never has to copy everything at once. Both designs give `O(1)` pushes and pops at the ends; ours is the simplest to write by hand.

### Common mistakes

- Copying the raw slots instead of the queue order.
- Forgetting `front = 0` after the copy.
- Growing at `count == cap - 1`.
- Computing the copy index with the **new** `cap` (doubling first, copying after).
- Not freeing the slot on a pop, so the last line shows stale items.
- Adding the new capacity to `copies` instead of the number of items copied.

### Edge cases our tests check

`c0 = 1` with many growths, pops on an empty ring, a ring filled and emptied without growing, a ring that wraps before it is full, a growth right after a wrap, two growths in a row, a ring that ends empty (only dots), and `50000` commands with up to about `65000` slots.

### Interview follow-ups

- "Also shrink the ring to half when it is only a quarter full." Copy in queue order into a ring of `cap / 2`. Shrinking at a quarter, not at a half, keeps a push and a pop near the boundary from copying every time.
- "Why double and not grow by 1.5?" Any factor above 1 gives amortized `O(1)`. A smaller factor wastes less memory but copies a bit more often.
- "Print the queue in order at the end instead of the raw slots." Loop `i` from 0 to `count - 1` and print `slots[(front + i) % cap]`, the same formula as the copy in `grow`.
- "Several programs read the same ring." Then a growth must not happen while one of them is in the middle of reading; real systems lock the ring or give each reader its own copy.
- "Give `O(1)` worst case for every push." Copy a few old items on each push into the new array in the background, instead of all at once. Real-time systems do this.

**Reflection: a growable ring is two ideas joined: the ring keeps its order in `front` and `% cap`, and the growth must copy along that order. Doubling makes the rare expensive push cheap on average, the same amortized idea as the two-stack queue.**
