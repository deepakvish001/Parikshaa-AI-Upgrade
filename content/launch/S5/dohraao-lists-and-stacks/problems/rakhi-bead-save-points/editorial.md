## Problem

**Beads go on the end of a string. Save points can be tied, and `B` goes back to the newest save point still there, taking off every bead after it and using the save point up. After any command, print how many different colours are on the string.**

```text
Input      Output
11         3
+ 3        2
S          1
+ 5
S
+ 3
+ 7
?
B
?
B
?
```

The string grows to `3 5 3 7`: three colours. The first `B` goes back to the second save point, so `3 5` is left: two colours. The second `B` goes back to the first save point: only `3`, one colour.

## Understand The Problem

This is a revision problem, so before any code let's name the tools. The story has two signals.

The first signal is **"go back to the newest save point"**. The save point tied last is the one used first. That is last in, first out: the save points form a **stack**. And the beads only ever come off from the **end** of the string, the newest first: the string is a **stack** too.

The second signal is **"how many different colours, after every command"**, with up to 80000 commands. Counting with a set on each question costs `O(n)`. Instead we keep a **count for every colour** and a running number of colours, and fix them whenever one bead goes on or comes off. Then a question is `O(1)`.

What about the cost of `B`? One `B` can take off thousands of beads. But a bead can be taken off **only once**, because once it is off it is gone. That is the **amortized** argument from the lesson: count pushes and pops, not the worst single step.

> **Note:** "Save point" and "undo" in a statement are a strong stack signal. When the save points can be nested, one inside another, you need a whole stack of them, not one variable.

Let's break the statement into its **key parts**:

- `+ c` adds a bead at the **end**.
- `S` remembers the string **as it is now**. Since beads only come off the end, "as it is now" is fully described by one number: the **length**.
- `B` goes back to the **newest** save point still there, and **uses it up**. With no save point, nothing happens.
- Two save points can be at the **same** length.
- `?` asks for the number of **different** colours.

Before any logic, let's write the shape of what we will fill in:

```cpp
void addBead(int c);   // push c, update the count of c
void savePoint();      // push the current length onto the knots stack
void goBack();         // pop a knot, pop beads down to its length, update counts
int colourCount();     // return the number of colours with count > 0
// main: read q commands, call the right function, print each answer
```

### Questions about the input

- Can `B` come with no save point? **Yes.** Then nothing happens.
- Can `S` come twice with no bead in between? **Yes.** Then two save points have the same length.
- Can a colour repeat? **Yes**, many times.
- How big are colours? **From 1 to 100000.** So a plain array of counts works.
- How many commands? **Up to 80000.** At least one is a `?`.

### Questions about the output

- How many lines? **One per `?`**, in order.
- How big is an answer? At most the number of beads, so at most 80000. An `int` is enough.

> **Note:** A save point stores only a **length**, not a copy of the string. Copying the string at every `S` would cost `O(n)` time and memory each time.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
+ 3, S, + 5, S, + 3, + 7, ?, B, ?, B, ?   ->  3, 2, 1
```

**Why this example?** It is the first sample. The save points are nested: the second is tied inside the first. The first `B` must use the second save point and the next `B` the first. Also, the first `B` takes off a bead of colour 3, but colour 3 is still on the string, so the count goes from 3 to 2, not to 1.

```text
?, B, + 4, + 9, S, S, + 9, + 6, ?, B, B, B, ?   ->  0, 3, 2
```

**Why this example?** It is the second sample. A `?` on an empty string gives 0, and a `B` with no save point does nothing. Two save points sit at the same length, 2. The first `B` takes off `9 6`; the second `B` takes off nothing but still uses up a save point; the third `B` finds none left.

```text
+ 1, + 1, + 1, S, + 2, B, ?   ->  1
```

**Why this example?** Three beads of the same colour count as one colour. When the bead of colour 2 comes off, its count drops to 0, so colour 2 leaves. Colour 1 never leaves, because its count stays at 3.

Some observations:

- Beads come off only from the end, so after `B` the string is exactly a **prefix** of what it was: the first `mark` beads, where `mark` is the stored length.
- The newest save point is always the **closest** one to the end of the string. So `B` takes off a block of beads from the end, the newest first. That is popping from a stack.
- A colour is on the string if and only if its count is more than 0. The number of colours changes only when a count goes **from 0 to 1** or **from 1 to 0**.

### Brute force

The direct idea: keep the string in a list and the save points in a list. On `B`, cut the list back to the stored length. On `?`, build a set of the colours and print its size.

```python
if cmd == "B" and knots:
    beads = beads[:knots.pop()]
elif cmd == "?":
    out.append(len(set(beads)))
```

It is correct, and it is our judge for testing. But each `?` costs `O(n)` to build the set. With 40000 beads and 40000 questions, that is about `1.6 · 10^9` steps. Too slow.

### Optimal

Let's keep four things:

- `beads`: the string, as a stack.
- `knots`: the save points, as a stack of lengths.
- `cnt[c]`: how many beads of colour `c` are on the string.
- `distinct`: how many colours have `cnt[c] > 0`.

Now each command:

- **`+ c`**: push `c` onto `beads`. Add 1 to `cnt[c]`. If `cnt[c]` became 1, colour `c` is new, so `distinct += 1`.
- **`S`**: push `len(beads)` onto `knots`.
- **`B`**: if `knots` is empty, do nothing. Else pop `mark` from `knots`. While the string is longer than `mark`, pop a bead `c`, subtract 1 from `cnt[c]`, and if `cnt[c]` became 0, `distinct -= 1`.
- **`?`**: print `distinct`.

```python
def go_back():
    global distinct
    if not knots:
        return
    mark = knots.pop()
    while len(beads) > mark:
        c = beads.pop()
        cnt[c] -= 1
        if cnt[c] == 0:
            distinct -= 1
```

Why is it fast? Every command except `B` is `O(1)`. A `B` can loop many times, but each turn of its loop pops one bead, and each bead was pushed by exactly one `+`. A bead that is popped is gone, so it can never be popped again. So over the **whole run**, the `while` loop turns at most as many times as there were `+` commands, at most `q`. All `B` commands together cost `O(q)`.

Why is it right? The string after `B` must be the string as it was when the save point was tied. Since that moment, beads were only added at the end or removed from the end. Any bead that was on the string at the save point and later removed would have needed a `B` to a save point **below** it, and that `B` would have used up our save point first, because ours is newer. So the first `mark` beads are untouched, and popping down to length `mark` gives exactly the saved string.

Now let's hand run the first sample. We write the stacks and the counts that matter after each command:

```text
command  beads        knots    cnt (non-zero)    distinct  output
+ 3      [3]          []       3:1               1
S        [3]          [1]      3:1               1
+ 5      [3, 5]       [1]      3:1 5:1           2
S        [3, 5]       [1, 2]   3:1 5:1           2
+ 3      [3, 5, 3]    [1, 2]   3:2 5:1           2
+ 7      [3, 5, 3, 7] [1, 2]   3:2 5:1 7:1       3
?                                                3         3
B        [3, 5]       [1]      3:1 5:1           2
?                                                2         2
B        [3]          []       3:1               1
?                                                1         1
```

Look at the first `B`. It pops `mark = 2` and takes off two beads: 7 (count of 7 goes to 0, so `distinct` drops to 2) and 3 (count of 3 goes from 2 to 1, so `distinct` stays). The second `B` pops `mark = 1` and takes off the 5.

And the second sample:

```text
command  beads           knots    distinct  output
?        []              []       0         0
B        []              []       0
+ 4      [4]             []       1
+ 9      [4, 9]          []       2
S        [4, 9]          [2]      2
S        [4, 9]          [2, 2]   2
+ 9      [4, 9, 9]       [2, 2]   2
+ 6      [4, 9, 9, 6]    [2, 2]   3
?                                 3         3
B        [4, 9]          [2]      2
B        [4, 9]          []       2
B        [4, 9]          []       2
?                                 2         2
```

The first `B` takes off 6 (colour 6 leaves) and the second 9 (colour 9 stays, one 9 is left). The second `B` pops a save point at length 2 when the string is already 2 long: no bead moves, but the save point is used up. The third `B` finds no save point and does nothing.

Two other plans come to mind. The first is to store a **copy** of the string, or a copy of the counts, at each `S`. Then `B` just restores the copy. It is correct, but every `S` copies up to 80000 numbers, and with 40000 save points that is billions of steps and a lot of memory. Storing only the length works because beads leave only from the end.

The second plan is to **recount** the colours only on `?`, but cleverly, for example by keeping a set and removing colours on `B`. A set alone cannot know if a colour is still on the string after one of its beads leaves. That is exactly what the count array tells us.

> **Note:** The `while` inside `goBack` looks like it could make the program `O(q^2)`. Count the pops instead: each bead is pushed once and popped at most once, so the total is `O(q)`.

Now the wrong turns. Each one is a mistake learners really make.

**Wrong turn 1: one variable for the save point.** Someone keeps `knot` as one number. A new `S` overwrites the old one, and after one `B` there is nothing to go back to. In the first sample, the second `B` does nothing and the last `?` prints 2 instead of 1. **Lesson: when save points can be nested, they form a stack. One variable remembers only the newest.**

**Wrong turn 2: going back without using the save point up.** Someone reads the top of `knots` but never pops it. Then every later `B` goes back to the same save point again. In the first sample, the second `B` goes back to length 2 again, and the last `?` prints 2. **Lesson: read the statement's "used up" as "pop", not "peek".**

**Wrong turn 3: taking beads off but not fixing the counts.** Someone cuts the string back on `B` but leaves `cnt` and `distinct` alone. The colours that left are still counted. In the first sample, it prints 3, 3, 3. **Lesson: when you keep extra data next to a stack, every pop must undo exactly what its push did.**

**Wrong turn 4: lowering `distinct` for every bead.** Someone writes `distinct -= 1` for each bead taken off, without checking that the count reached 0. With repeated colours, a colour is subtracted again and again while beads of it are still there. In the first sample, the first `B` drops `distinct` from 3 to 1 instead of 2. **Lesson: the number of colours changes only when a count crosses between 0 and 1, in either direction.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `S` store only the length? Yes.
- Does `B` with an empty `knots` do nothing? Yes, we check first.
- Does `B` **pop** the save point? Yes.
- Does the `while` stop at the stored length, and update `cnt` for every bead? Yes.
- Does `distinct` change only when a count goes from 0 to 1 or from 1 to 0? Yes.
- Is the count array big enough for colour 100000? Yes, size 100001.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Look at how `knots` grows and shrinks, and how `distinct` changes only when a colour appears or leaves.

[[visual:rakhi-beads-dry-run]]

### What is the time complexity?

`+`, `S` and `?` are `O(1)`. All the `B` commands together pop at most as many beads as were pushed, so they cost `O(q)` in all. The time complexity is `O(q)`. The brute force is `O(q · n)` because of the set on every `?`.

### What is the space complexity?

The two stacks hold at most `q` numbers each, and the count array has 100001 cells. That is `O(q + C)`, where `C = 100000` is the number of colours.

### Interesting observations

- A save point needs only a length because the string changes only at its end. If beads could be removed from the middle, we would need to store more, or keep a log of every change and undo the log.
- The count array is the classic way to keep "how many different" under adds and removes. A set alone cannot do it, because it forgets how many beads of each colour there are.
- Our `B` is a batch of ordinary pops. Many undo systems work like this: the save point is a marker on a stack of changes, and going back pops changes until the marker.
- The answer never needs the order of the beads, only the counts. But `B` needs the order, to know which beads came after the save point. That is why we keep both the stack and the counts: each one answers a different question.
- Two save points at the same length are fine. The second `B` simply pops nothing. Code that skips empty pops by accident, for example by not popping a save point when no bead moves, fails here.

### How to test it yourself

Use the brute force as a judge and compare on many small random cases: up to 30 commands and only a few colours, so repeats are common. Print the first case where the two programs differ, and run it by hand with the table above; a small failing case is worth more than a big one. Add tests with many nested save points followed by many `B`s, tests where `B` comes with no save point, and tests with `S S` and no bead in between.

### Common mistakes

- One variable instead of a stack of save points.
- Peeking at the newest save point instead of popping it.
- Taking beads off without fixing the counts.
- Lowering the number of colours for every bead, not only when a count reaches 0.
- Copying the whole string at every save point.
- Counting the colours with a set on every question.

### Edge cases our tests check

A `?` on an empty string; `B` with no save point; two save points at the same length; a save point at length 0; many save points inside one another unwound one by one; strings of a single colour; colours at 1 and at 100000; and 80000 commands with long runs of `B`.

### Interview follow-ups

- "Also support `-`: take off the last bead." It is one pop with the same count update. But now a save point can be **longer** than the string. Agree on what `B` means then, for example "nothing comes off".
- "Print the colour that has the most beads." Keep, for every count value, how many colours have it, and the current best. A push raises one colour's count by 1, and a pop lowers it by 1, so the best changes by at most 1 each time.
- "Redo: after `B`, bring the beads back." Push the popped beads onto a third stack, in order, and re-add them on redo. A new `+` clears that stack, just like in editors.
- "Save points have names, and `B name` goes back to a named one." Then the stack is not enough for finding it: keep a map from name to its place in the stack, and pop every save point above it too.

**Reflection: when a story has nested save points, keep them as a stack of lengths, and keep a count per colour next to the main stack. Every pop undoes its push, and each item is popped at most once, so the whole run is `O(q)`.**
