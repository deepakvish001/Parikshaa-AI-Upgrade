## Problem

**Carts on a one-lane road move east (positive) or west (negative). When an east cart meets a west cart, the lighter one leaves, and equal loads both leave. Print the carts left at the end, west to east. Write it as `cartsLeft(carts)`.**

```text
Input                  Output
7                      2
4 7 -3 -8 6 -6 2       -8 2
```

`-3` loses to `7`. `-8` beats `7` and then `4`. `6` and `-6` are equal, so both leave. `2` drives away east.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the questions that decide everything are "which pairs can meet at all?" and "what happens on equal loads?". Both answers are in the statement, but they are easy to read past.

Let's break the statement into its **key parts**:

- The carts are given **west to east**, the order they stand on the road.
- The sign is the **direction**: `+` east, `-` west. The absolute value is the **load**.
- A clash happens only between an **east** cart and a **west** cart that drive **towards** each other.
- The **lighter** one leaves; on **equal** loads, **both** leave.
- We print the survivors **in road order**, with their signs; `0` alone if none survive.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> cartsLeft(const vector<int>& carts) {
    // returns the carts that are never removed, west to east
}
```

We don't know the steps yet. But we know the input is one list, the output is a sub-list in the same order, and a cart is either kept or removed: no cart ever changes its load or direction.

### Questions about the input

- Can `n` be 1? **Yes.** One cart never meets anyone.
- Can a load be 0? **No.** Every cart has a direction.
- Can loads repeat? **Yes**, and equal loads are the special case.
- Is the input sorted in any way? **No.**

### Questions about the meetings

- Do two east carts ever meet? **No.** Same speed, same direction.
- Does a west cart that stands **west** of an east cart meet it? **No.** They drive apart.
- So which pairs can meet? Only an **east cart on the west side** and a **west cart on the east side** of it, with nothing between them that stops one of them first.
- Does the winner lose speed or load? **No.** It drives on unchanged and can meet the next cart.

### Questions about the output

- Can the answer be empty? **Yes**, print only `0`.
- Can the answer be the whole input? **Yes**, if no east cart has a west cart somewhere to its east.
- Is the order of the survivors their road order? **Yes.** Nobody overtakes, so we print them in the order they stood in the input, with their signs as given.

> **Note:** "Same speed" is what makes this problem simple. Nobody overtakes, so the order of carts on the road never changes. A cart either stays in its place in the line or leaves. That means the answer is a subsequence of the input.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
-2 -1 1 2   ->   -2 -1 1 2
```

**Why this example?** It is the "nobody meets" case: west carts are all on the west side, east carts all on the east side. A careless rule "different signs fight" would destroy everything here.

```text
1 2 3 4 -10   ->   -10
```

**Why this example?** One west cart wins four fights in a row. After beating `4` it is not done: it drives on and meets `3`, then `2`, then `1`. Any solution that lets a winner fight only once fails here.

```text
5 5 5 -5 -5 -5   ->   (nothing, print 0)
```

**Why this example?** Equal loads, three times. The first `-5` meets the last `5`, both leave; the next `-5` meets the next `5`; and so on.

We will use the first sample for the hand run: it has a west cart that loses, one that wins twice, and an equal pair.

Some observations:

- Read the carts from west to east. When a **west** cart `v` arrives, the carts already read are all to its west. The first one it can meet is the **nearest** survivor to its west, if that survivor moves east.
- If `v` beats it, the next one `v` can meet is the survivor just before that, again only if it moves east.
- So the survivors so far behave like a **pile**: the newest one is fought first, and a cart is removed from the top. That is a **stack**.
- An **east** cart that arrives never fights anyone already read (they are all west of it, and it drives away from them). It just goes on top of the pile and waits.

### Which tool and why

The clue is "the most recent one meets first, and after a win, the one before it". From the clue map: "matching", "the most recent open one" → **a stack**. The pile of safe carts is exactly the stack; a west cart pops east carts from the top while it wins. It is the same shape as matching brackets, where `(` waits on the stack and `)` closes the nearest open one. The extra twist is the loads: a "closing" cart may be destroyed instead of closing.

### Brute force

The most direct idea follows the story: find a meeting, settle it, repeat.

```python
changed = True
while changed:
    changed = False
    for i in range(len(a) - 1):
        if a[i] > 0 and a[i + 1] < 0:
            settle the clash between a[i] and a[i + 1]
            changed = True
            break
```

Each settled clash removes at least one cart, so there are at most `n` clashes, and each search scans up to `n` carts. That is `O(n^2)`: fine for small tests, which is why we keep it as `brute.py`, but too slow for 100000 carts. A slightly smarter version plays "rounds" (settle every touching pair in one scan, then scan again). It is still `O(n^2)` in the worst case: put 98000 light east carts in front of one heavy west cart. The west cart beats one cart per round, so there are about 98000 rounds of about 100000 steps each.

### Optimal

One pass from west to east with a stack `st` of safe carts.

For each cart `v`:

1. If `v > 0` (east): push it. It cannot meet anything read so far.
2. If `v < 0` (west): while the stack is not empty and the top moves east:
   - top lighter than `|v|`: pop the top (it leaves) and **keep going**;
   - top equal to `|v|`: pop the top, and `v` leaves too; stop;
   - top heavier: `v` leaves; stop.
3. If `v` is still alive after the loop, push it. (The loop ends with a living `v` only when the stack is empty or the top moves west; either way `v` will never meet anyone again.)

```python
for v in carts:
    alive = True
    while alive and v < 0 and st and st[-1] > 0:
        top = st[-1]
        if top < -v:
            st.pop()
        elif top == -v:
            st.pop()
            alive = False
        else:
            alive = False
    if alive:
        st.append(v)
```

Let's run it by hand on the first sample, `4 7 -3 -8 6 -6 2`:

```text
v = 4    east, push                 st = [4]
v = 7    east, push                 st = [4, 7]
v = -3   top 7 > 3: -3 leaves       st = [4, 7]
v = -8   top 7 < 8: pop 7           st = [4]
         top 4 < 8: pop 4           st = []
         stack empty: push -8       st = [-8]
v = 6    east, push                 st = [-8, 6]
v = -6   top 6 == 6: pop, both out  st = [-8]
v = 2    east, push                 st = [-8, 2]
```

The stack, read from bottom to top, is the answer: `-8 2`.

Now the second sample, `-2 -1 1 2`: `-2` finds an empty stack, push. `-1` finds top `-2`, which moves west, so the loop does not run; push. `1` and `2` are east carts; push. Nothing was popped, the answer is all four carts.

One more, the "one cart clears the row" example `1 2 3 4 -10`, as a table of the stack after each cart:

```text
cart   stack after it      what happened
1      [1]                 push
2      [1, 2]              push
3      [1, 2, 3]           push
4      [1, 2, 3, 4]        push
-10    [-10]               pops 4, 3, 2, 1, then pushed on the empty stack
```

The last cart did four pops in one turn of the `for` loop. That is the turn that looks expensive, and a later section shows why it is not.

Why does the stack give the right answer, and not only on these examples? Look at a west cart `v` at the moment we read it. Everything that can ever stop `v` is to its west, and the stack holds exactly the carts to its west that are still alive after all the clashes among themselves. (A cart popped earlier was beaten by a cart to its east that `v` has not overtaken, so it is gone before `v` could ever reach it.) The nearest alive cart to the west of `v` is the top. If it moves west, it drives ahead of `v` at the same speed, and `v` never meets anything again. If it moves east, `v` meets it next, and the loads decide. So each step of the loop is exactly the next real meeting of `v`, and by induction over the carts, the stack after the last cart is the true end state.

> **Note:** The loop condition has four parts: `alive`, `v < 0`, the stack is not empty, and the **top moves east**. Drop the last one and a west cart starts "fighting" another west cart. Drop the emptiness check and the code reads the top of an empty stack. Mistake number 7 of this stage, "popping an empty stack", hides right here.

A wrong turn worth seeing: "two carts with different signs next to each other always fight". On `-3 3` that makes them fight, but `-3` is on the west side driving west and `3` is on the east side driving east: they drive apart. **Lesson: the order matters, not only the signs. Only east-then-west (`+` then `-`) can meet.**

A second wrong turn: "a west cart fights the top once; if it wins, push it". On the first sample, `-8` beats `7`, is pushed on top of `4`, and the answer becomes `4 -8 2`. But `-8` keeps driving and meets `4`. **Lesson: a win is not the end; use `while`, not `if`.**

A third wrong turn: "on equal loads, pop the top and push `v`" (or keep the top and drop only `v`). Either way one cart too many is left. **Lesson: test the tie on purpose. The statement says both leave, and the samples include a tie.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does an east cart get pushed without any fight? Yes.
- Does the loop require the **top to move east**? Yes.
- Does a winning west cart **keep fighting**? Yes, it is a `while`.
- Do equal loads remove **both**? Yes: pop, and `alive = false`.
- Is the empty answer printed as the single line `0`? Yes.

[[code-tabs]]

In Java and C the stack is a plain array with a `size` counter, which is the fastest choice and makes "pop" just `size--`. In C++ a `vector` with `push_back` and `pop_back` does the same. Python and JavaScript use their lists.

A few language notes:

- **C++ and Java:** the loads fit in `int` (at most 10000), and the comparison `top < -v` never overflows. If loads went up to `2^31 - 1`, `-v` would still be safe, but `abs(INT_MIN)` would not; the statement keeps loads small and non-zero so this never comes up.
- **Java:** reading 100000 numbers with `Scanner` is slow; our `In` class (a `BufferedReader` with a `StringTokenizer`) is fast enough.
- **Python:** `st[-1]` on an empty list raises `IndexError`. The `st and` in the condition protects it, and the order of the conditions matters: `st` must be checked before `st[-1]`.
- **Output:** build the whole output as one string and print it once. Printing 100000 numbers one call at a time can cost more than the algorithm itself.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame shows a push or the result of one meeting.

[[visual:cart-clash-dry-run]]

### What is the time complexity?

There is a `while` loop inside a `for` loop, so it looks like `O(n^2)`. Count the work per cart instead. Every cart is **pushed at most once** and **popped at most once**. Each turn of the `while` loop either pops a cart or ends the loop (one extra check per cart). So the total work is at most `n` pushes + `n` pops + `n` final checks, and the time complexity is `O(n)`. This is the amortized argument of this stage: count each item once in and once out.

### What is the space complexity?

The stack holds at most `n` carts, so `O(n)`.

### Interesting observations

- The answer always has a simple shape: some west carts first, then some east carts. A west cart left of an east cart is fine (they drive apart); an east cart left of a west cart would have met it. So the survivors are `- - ... - + + ... +`.
- The order in which clashes "really" happen in time does not change the result. That is why the stack, which settles them in reading order, gives the same answer as the brute force, which settles them in any order.
- A heavy west cart near the east end can clear the whole road. That single cart causes many pops, but those pops are paid for by the pushes before them.
- The stack bottom can hold west carts forever: once a west cart reaches the bottom (or sits on another west cart), nothing read later can reach it.

### Common mistakes

- "Different signs fight" without checking the order.
- `if` instead of `while`: a winner fights only once.
- Equal loads remove only one cart.
- Forgetting that the top must move east before fighting.
- Printing an empty second line when nothing is left (print only `0`).
- Reading the top before checking that the stack is not empty: a crash on the first west cart of the road.

### A quick stress test

The brute force is the best checker here because it follows the story literally. Generate random roads of 5 to 15 carts with loads 1 to 3 (small loads make many ties), run both programs, and compare. Then add the special shapes by hand: all east, all west, west-then-east, east-then-west. If the stack solution agrees with the brute force on a few thousand such roads, the four conditions of the loop are almost surely right.

### Edge cases our tests check

One cart; an equal pair that leaves nothing; `-3 3` (apart); one west cart beating a whole row; one east cart beating a whole row of west carts; three equal pairs; alternating `2 -2 2 -2`; a heavy wall at the east end (98000 east carts, then 2000 heavy west carts) that makes a round-by-round replay far too slow; and long random roads with only 3 distinct loads, where ties are everywhere.

### Interview follow-ups

- "Carts have different speeds." Then carts can overtake, the order changes, and you need event simulation with a heap ordered by meeting time. The stack works only because nobody overtakes.
- "Print how many carts each survivor pushed into the field." Keep a counter with each stack entry; when a cart is popped by `v`, add its own counter plus 1 to `v`'s counter.
- "The road is a circle." Then the last cart can meet the first. Run the line version twice around, or break the circle at a point where nothing can cross, such as between a west cart and an east cart that drive apart.
- "The winner loses load equal to the loser's load." Then `v` becomes `v + top` after a win (closer to 0), and the loop still works with one extra line.
- "Answer many roads in one input." Reuse the same stack, cleared between roads; the total time is linear in the total number of carts.

**Reflection: when the newest item is the first one to interact, and a win sends you on to the item before it, think of a stack. Then count pushes and pops, not loops, to see that a `while` inside a `for` is still linear.**
