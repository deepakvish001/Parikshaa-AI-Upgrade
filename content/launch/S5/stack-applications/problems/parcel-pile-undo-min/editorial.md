## Problem

**Simulate a pile of parcels with four commands: `+ w` (push), `-` (pop), `u` (undo the newest change not yet undone) and `?` (print the lightest weight, or `EMPTY`). Every command must take `O(1)` time.**

```text
Input     Output
12        5
+ 5       3
+ 3       5
+ 7
-
-
?
u
?
u
u
u
?
```

After `5, 3, 7` and two pops, only `5` is left. The first undo puts `3` back, so the lightest is `3`. The next three undos reverse, in order, the pop of `7`, the push of `7` and the push of `3`. Only `5` is left again.

## Understand The Problem

Let's not jump to code. This problem joins two ideas from the lesson, the **min stack** and **undo**, and the bugs live exactly where they meet.

> **Note:** In an interview, a problem with "undo" always needs one question first: "can an undo itself be undone?" Here the answer is **no**. That one answer decides whether the history is a simple stack (our case) or something with a redo side.

Let's break the statement into its **key parts**:

- The pile is a **stack**: we only add and remove at the top.
- `?` asks for the **lightest** weight in the whole pile, not the top.
- A **change** is a `+`, or a `-` that really removed a parcel.
- `u` reverses the **newest change that has not been undone**. Changes are undone in reverse order: last in, first out.
- An undo is **never** a change: it is not recorded and cannot be undone.
- A `-` on an empty pile does nothing and is **not** a change.
- Every command must be **`O(1)`**.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void pushParcel(int w);    // put w on top, remember the change
void popParcel();          // take the top off (if any), remember the change
string undoLast();         // reverse the newest change; return "push", "pop" or ""
int lightest();            // lightest weight now, or -1
```

We don't know every line yet. But we know there are two kinds of state: the pile itself, and the list of changes that can still be undone.

### Questions about the input

- Can `?` come on an empty pile? **Yes**: print `EMPTY`.
- Can `-` come on an empty pile? **Yes**: nothing happens, nothing is recorded.
- Can `u` come with nothing to undo? **Yes**: nothing happens.
- Can two parcels have the same weight? **Yes**, and this matters a lot.
- How big are the weights? **Up to `10^9`**: they fit in a 32-bit `int`.
- How many commands? **Up to `2 · 10^5`.**

### Questions about undo

- Undo of a `+`: where is that parcel now? **On top.** Every change made after it has already been undone, so the pile is exactly as it was right after that push.
- Undo of a `-`: what goes back? **The same parcel**, with the same weight, on top.
- Two undos in a row? **They reverse the two newest changes**, one after another.

> **Note:** The first question above is the key fact of the whole problem. Because undos go in reverse order, the change we undo always touches the **current top**. So undo never needs to reach into the middle of the pile, and it can be `O(1)`.

### Why is the undone push always on top? A timeline

Let's convince ourselves with a timeline, because the whole solution rests on it. Number the changes 1, 2, 3, ... in the order they happen. Suppose we are about to undo change `k`, a push of `w`. Every change after `k` (numbers `k + 1`, `k + 2`, ...) has already been undone, otherwise one of them would be newer and would be undone first. Undoing a change returns the pile to the state just before that change. So after all of them are undone, the pile is exactly the pile right **after** change `k`, and right after a push of `w`, the parcel `w` is on top.

```text
change 1: + 5      pile [5]
change 2: + 3      pile [5, 3]
change 3: - (3)    pile [5]
undo 3             pile [5, 3]     back to "after change 2"
undo 2             pile [5]        3 is on top, as promised
```

The same reasoning shows that undoing a pop of `w` puts back the right parcel in the right place: right after change `k` the pile was "before `k`" minus its top `w`, so pushing `w` back restores "before `k`" exactly.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
+ 5   + 3   u   u   ?      ->  EMPTY
```

**Why this example?** It fixes the meaning of two undos in a row. The first undo reverses `+ 3`, the second reverses `+ 5`. If an undo could be undone, the second `u` would bring `3` back instead, and the answer would be `3`.

```text
+ 9   -   -   u   ?        ->  9
```

**Why this example?** The second `-` meets an empty pile. It is not a change, so the `u` reverses the first `-`, and `9` comes back. If we had recorded the empty pop, the undo would reverse "nothing" and the pile would stay empty.

```text
+ 4   + 4   -   ?          ->  4
```

**Why this example?** The lightest weight is there twice. After one pop, the other `4` is still in the pile. Any method that keeps "the minimum" only once will lose it here.

We will use the first sample for the hand run: it has pushes, pops, a minimum that changes, and a chain of undos of both kinds.

Some observations:

- A stack only changes at the top. While a parcel is in the pile, everything **below** it stays the same. So "the lightest from the bottom up to this parcel" never changes while the parcel is there.
- Changes are undone in reverse order. The changes themselves form a **second stack**.
- Undo of a push is a pop. Undo of a pop is a push of the same weight. So undo needs no new machinery: it calls the operations we already have, in reverse.

### Brute force

The most direct idea: keep the pile as a list, keep the change stack, and on every `?` scan the pile.

```python
if pile:
    best = pile[0]
    for w in pile:
        best = min(best, w)
```

It is correct. Undo is still `O(1)`: pop the change stack and do the opposite. But `?` costs `O(n)` for a pile of `n` parcels. Our anti test pushes about 66000 parcels and then asks about 120000 questions. That is about `8 · 10^9` comparisons: far too slow.

An even simpler brute force, which our checker uses on small tests, keeps a **snapshot of the whole pile** after every change. Undo just goes back one snapshot. It is easy to trust, but every change copies the pile, so it is `O(n)` per change too.

| method | `+` and `-` | `u` | `?` | anti test |
|---|---|---|---|---|
| snapshots | `O(n)` copy | `O(1)` | `O(n)` | too slow |
| scan on `?` | `O(1)` | `O(1)` | `O(n)` | about `8 · 10^9` steps |
| `mins` next to `vals` | `O(1)` | `O(1)` | `O(1)` | about `2 · 10^5` steps |

Both are useful as a check, and both show what we must avoid: **no work proportional to the pile size inside one command**.

### Optimal

**Step 1: the min stack.** Next to each parcel we store one more number:

```text
mins[i] = the lightest weight among vals[0], vals[1], ..., vals[i]
```

When we push `w`, `mins` of the new top is `min(w, mins[-1])`, the smaller of `w` and the old top of `mins`, or just `w` if the pile was empty. When we pop, we drop both cells. The answer to `?` is always the top of `mins`.

Why is this right after pops? Because the cell below the top was computed when **its** parcel was pushed, and nothing below it has changed since. So after a pop, the new top of `mins` is still exactly right.

**Step 2: the history stack.** Each change is pushed on a stack `hist`:

- a push of `w` records `("push", w)`;
- a pop that removed `w` records `("pop", w)`;
- an empty pop records nothing;
- an undo records nothing.

**Step 3: undo.** Pop the newest record from `hist`:

- `("push", w)`: the parcel `w` is on top (see the note above). Pop it: drop the top of `vals` and of `mins`.
- `("pop", w)`: push `w` back on top **the normal way**, which also computes its `mins` cell again.

That is all. Every command does a constant number of stack operations.

Here is the core in Python:

```python
def put_on_top(w):
    low = w if not mins else min(w, mins[-1])
    vals.append(w)
    mins.append(low)


def undo_last():
    if not hist:
        return ""
    kind, w = hist.pop()
    if kind == "push":
        vals.pop()
        mins.pop()
    else:
        put_on_top(w)
    return kind
```

Let's run it by hand on the first sample. `vals`, `mins` and `hist` are drawn bottom to top, left to right.

```text
cmd   vals        mins        hist                                   output
+ 5   [5]         [5]         [push 5]
+ 3   [5, 3]      [5, 3]      [push 5, push 3]
+ 7   [5, 3, 7]   [5, 3, 3]   [push 5, push 3, push 7]
-     [5, 3]      [5, 3]      [push 5, push 3, push 7, pop 7]
-     [5]         [5]         [push 5, push 3, push 7, pop 7, pop 3]
?                                                                    5
u     [5, 3]      [5, 3]      [push 5, push 3, push 7, pop 7]        (pop 3 reversed)
?                                                                    3
u     [5, 3, 7]   [5, 3, 3]   [push 5, push 3, push 7]               (pop 7 reversed)
u     [5, 3]      [5, 3]      [push 5, push 3]                       (push 7 reversed)
u     [5]         [5]         [push 5]                               (push 3 reversed)
?                                                                    5
```

The output is `5, 3, 5`, the same as expected. Look at the row after `+ 7`: `mins` reads `5, 3, 3`, because `7` is not lighter than `3`. And look at the undo that puts `7` back: it recomputes `min(7, 3) = 3`, the same cell as before. Pushing back the normal way rebuilds the cell for free.

> **Note:** Notice that `hist` and `vals` move together but are **not** the same stack. A pop shrinks `vals` but grows `hist`. An undo shrinks `hist` and can grow or shrink `vals`. Keeping two separate stacks for two separate meanings is the whole design.

Now the second sample, which is about the empty cases and equal weights:

```text
cmd   vals      mins      hist                 output
?     []        []        []                   EMPTY
-     []        []        []                   (empty pile: nothing, not recorded)
u     []        []        []                   (nothing to undo)
+ 4   [4]       [4]       [push 4]
+ 4   [4, 4]    [4, 4]    [push 4, push 4]
-     [4]       [4]       [push 4, push 4, pop 4]
?                                              4
u     [4, 4]    [4, 4]    [push 4, push 4]     (pop 4 reversed)
-     [4]       [4]       [push 4, push 4, pop 4]
?                                              4
```

One more trace, where pops and pushes are mixed before the undos, because that is where people expect undo to "get lost":

```text
cmd   vals        mins        hist
+ 8   [8]         [8]         [push 8]
+ 2   [8, 2]      [8, 2]      [push 8, push 2]
-     [8]         [8]         [push 8, push 2, pop 2]
+ 6   [8, 6]      [8, 6]      [push 8, push 2, pop 2, push 6]
u     [8]         [8]         [push 8, push 2, pop 2]           (push 6 reversed: 6 was on top)
u     [8, 2]      [8, 2]      [push 8, push 2]                  (pop 2 reversed: 2 is back, lightest 2)
u     [8]         [8]         [push 8]                          (push 2 reversed)
```

At every undo, the parcel being taken off or put back is at the top, exactly as the timeline argument promised. Nothing ever has to be searched for.

**Why is this correct in general?** Two facts, each easy to check.

1. **The `mins` invariant.** At every moment, `mins[i]` is the minimum of `vals[0..i]`. A push keeps it, because the new cell is computed from the cell below. A pop keeps it, because it removes a cell and its partner and touches nothing else.
2. **The undo invariant.** At every moment, the pile equals what you get by applying the recorded changes in `hist`, in order, to an empty pile. A push or a real pop adds one change and applies it. An undo removes the newest change and applies its opposite, so the pile goes back to the state before that change. Because only the newest change is ever removed, its opposite always acts on the top.

Together: the pile is always right, and `?` reads the right minimum from the top.

#### A wrong turn: the second min stack with `<`

The lesson shows a second way to build a min stack: a separate stack `low` that gets a weight only when it is lighter than or equal to its top, and loses its top when the popped weight equals it. Many people write "lighter than" with a strict `<`:

```text
+ 4      pile [4]       low [4]
+ 4      pile [4, 4]    low [4]          (4 < 4 is false: not saved)
-        pile [4]       low []           (popped 4 == low top: low loses its only 4)
?        prints EMPTY, but a 4 is still on the trolley
```

**Lesson: with equal minimums, each copy must be saved, so the test is `<=`.** Our parallel `mins` array has no such trap, because every parcel always gets its own cell.

The second-stack method itself is fine when it is written with `<=`. Here is the same trace with `<=`, plus an undo, so you can see that it also works with our history:

```text
+ 4      pile [4]       low [4]
+ 4      pile [4, 4]    low [4, 4]       (4 <= 4: saved again)
-        pile [4]       low [4]          (popped 4 == low top: one copy goes)
?        prints 4
u        pile [4, 4]    low [4, 4]       (undo of the pop is a normal push)
```

It saves memory when the minimum rarely changes, because `low` stays short. But it has two places to get wrong (`<=` and the equality test on pop), while the parallel `mins` array has none. In a contest, choose the version with fewer traps.

#### A wrong turn: "an undo is also a change"

It feels natural to record an undo as the opposite change, so that a later undo reverses it:

```text
+ 5   + 3   u   u
first u:   reverses push 3, then records pop 3
second u:  reverses pop 3: 3 comes back!
```

That is a **toggle**, not the undo of this problem. Here, the second `u` must reverse `+ 5`. **Lesson: read the undo rule twice. A stack of changes where undos are never recorded is the "undo only" model; a toggle or a redo needs a different design.**

#### A wrong turn: recording the empty pop

If `popParcel` records a change even when the pile is empty (for example with a weight of 0, or with no weight at all), then a later undo "reverses" a pop that never happened. Either a phantom parcel appears, or the real change before it is skipped. **Lesson: record only what really happened.**

#### A wrong turn: `Integer ==` in Java

With `Deque<Integer>` and the second-stack method, the check "is the popped weight the same as the top of `low`?" is often written `pile.peek() == low.peek()`. That compares two `Integer` **objects**. Java reuses objects only for values from -128 to 127. For a weight like `500`, the two stacks hold two different objects with the same value, `==` is false, and the minimum is never removed from `low`. **Lesson: compare boxed numbers with `equals`, or unbox them into `int` first, or use plain `int` arrays as our reference does.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does every parcel get its own `mins` cell, computed from the cell below? Yes.
- Does `?` read only the top of `mins`, never scan? Yes.
- Does a pop on an empty pile return without recording? Yes.
- Does an undo record nothing? Yes.
- Does undo of a pop push the weight back through the normal push code, so its `mins` cell is rebuilt? Yes.
- Are the stacks plain arrays with a size counter in Java and C, as in the lesson? Yes; at most `2 · 10^5` cells each.

Two small coding points. First, read the input in one go and split it into tokens: with `2 · 10^5` commands, reading line by line with slow input functions can cost more than the whole algorithm. Our references read all tokens at once in Python and JavaScript, use `cin` with `sync_with_stdio(false)` in C++, and the `In` class in Java. Second, collect the answers in one buffer and print once at the end, for the same reason. These two habits matter in every problem with many commands, not only in this one.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: two stacks for two meanings, and the fact that undo always works on the top.

## Testing / Reflection

Let's watch the code on the first sample. Every push, pop, undo and question is one frame. Watch `mins` keep the lightest weight next to each parcel, and `hist` grow on changes and shrink on undos.

[[visual:parcel-pile-dry-run]]

### What is the time complexity?

Each command does a constant number of pushes and pops on `vals`, `mins` and `hist`. So the time complexity is `O(1)` per command and `O(q)` for all of them. Compare this with the scanning brute force: `O(n)` per question, about `8 · 10^9` steps on our anti test.

### What is the space complexity?

`vals` and `mins` hold at most one cell per parcel in the pile. `hist` holds at most one record per change, and there are at most `q` changes. So the memory is `O(q)`: a few megabytes for `2 · 10^5` commands.

### Interesting observations

- `hist` can be **taller** than the pile. After 1000 pushes and 1000 pops the pile is empty but `hist` has 2000 records. Undo can then rebuild the whole pile, one parcel at a time.
- Undo needs no new code for the minimum. Reversing a pop is just a push, and a push already knows how to build its `mins` cell.
- The `mins` array is a **prefix minimum** that lives on a stack. A prefix minimum of an array never changes when you add at the end; a stack only adds and removes at the end, so the two fit perfectly.
- The history stack is what editors, spreadsheets and even version control keep in some form. Each one stores "what changed", not "the whole document", for the same reason we do not keep snapshots: copying everything on every change is too slow.
- If undo could reach into the middle of the pile (for example "undo the change made at time 17"), none of this would work in `O(1)`. The LIFO order of undos is what makes the problem easy.

### What if weights were huge or negative?

Nothing in the method depends on the size or sign of the weights; it only compares them. If weights could be negative, the "`-1` means empty" convention of `lightest()` would break, because `-1` could be a real answer. Then return a pair (found, value), or check emptiness separately before reading `mins`. This is a good habit in general: a special value for "no answer" is safe only when it can never be a real answer.

### Common mistakes

- Scanning the pile on each `?`: correct but too slow.
- `<` instead of `<=` in the second-stack method: equal minimums get lost.
- Recording a pop on an empty pile.
- Recording undos, which turns undo into a toggle.
- Undoing a pop by writing the weight back but forgetting its `mins` cell (or copying a stale value).
- In Java, comparing two `Integer` objects with `==`.
- Printing `-1` instead of `EMPTY`: `lightest()` returns `-1`, and the printing code must turn that into `EMPTY`.
- Reading `mins` before checking that the pile is not empty: in C++ `back()` on an empty `vector` is undefined behaviour, and in Python `mins[-1]` raises an error.

### Edge cases our tests check

Questions on an empty trolley, pops and undos with nothing to act on, a pop on an empty pile followed by an undo, two and three equal lightest weights, equal weights above 127, long chains of undos that rebuild and then dismantle a pile, the largest weight `10^9`, and very tall piles with about 120000 questions (where the scanning method runs out of time).

### How the tests were built

The generator replays every command on a model pile while it writes the test, so it can steer the mix: it often pushes a weight lighter than the current lightest (so the answer changes a lot), it makes "waves" of pushes, then pops, then undos (so undo of a pop is tested thousands of times), it uses only the weights 1, 2 and 3 in one mode (so equal minimums are everywhere), and in the "tall" mode it pushes a third of the commands first and then asks mostly `?`.

### Testing it yourself: a stress test

The surest way to trust a solution like this is to compare it with the snapshot brute force on thousands of tiny random tests. Write a small generator that prints 10 to 20 commands with weights from 1 to 5 (small weights make equal minimums common), run both programs, and stop at the first difference. Tiny tests are the point: when the two outputs differ, the test is short enough to trace by hand with three columns, `vals`, `mins` and `hist`, as we did above. Most of the wrong turns in this editorial show up within the first hundred random tests: the `<` mistake needs only two equal weights and a pop, the toggle mistake needs only two undos in a row, and the empty-pop mistake needs only a `-` on an empty pile followed by `u`.

### What the Java and C stacks look like

Our Java and C references do not use any library stack. They use plain arrays and a size counter, as the lesson built them:

```text
vals  [5][3][7][ ][ ] ...      size = 3   (top is vals[size - 1])
mins  [5][3][3][ ][ ] ...
push: vals[size] = w; mins[size] = low; size++
pop:  size--             (the old cells stay in memory but are ignored)
```

A pop does not even clear the cell; it only moves `size`. The next push simply writes over it. Because the arrays are sized for `2 · 10^5` cells, the largest the pile can ever be, there is never a resize. In C++, `vector` with `push_back` and `pop_back` does the same thing for us. In Python, a `list` with `append` and `pop` is the same picture again.

### Check yourself

Work out the output by hand with `vals`, `mins` and `hist`:

```text
+ 6   + 2   + 9   -   -   -   u   u   ?   u   ?
```

The three pops empty the pile. The first undo brings back `6`, the second brings back `2`, so the first `?` prints `2`. The third undo brings back `9`, and the lightest is still `2`. So the output is `2` and `2`.

### A question to ask yourself after solving

Why did this problem need **two** stacks, when the min stack of the lesson needed only one (of pairs)? Because there are two different "last in, first out" orders here. The pile is LIFO in **space**: the parcel put on last is the first one that can come off. The history is LIFO in **time**: the change made last is the first one undone. A pop changes the first order and adds to the second; an undo walks back along the second and moves the first in either direction. Whenever a problem has two kinds of "most recent", expect two stacks, and give each one a clear, single meaning. Mixing them in one stack is how the toggle bug and the empty-pop bug are born.

It also helps to say in words what each stack holds before writing code: "`vals` is the pile, bottom to top; `mins[i]` is the lightest of `vals[0..i]`; `hist` is every real change that has not been undone, oldest first." If you can say it in one sentence, you can also check it after each command while debugging, and the first command after which the sentence is false is where your bug is.

### Interview follow-ups

- "Add redo." Keep a second stack: an undo moves its record there; a redo moves it back and applies it again; a new change clears it. Our cyber-cafe editor problem uses this.
- "Also answer the heaviest parcel." Keep a `maxs` array the same way.
- "Undo the last `k` changes at once." Pop `k` records; the cost is `O(k)`, which is fine because each record is undone at most once overall in this model.
- "Answer the lightest among the top `k` parcels." That is a different question: the prefix minimum from the bottom does not help. A sparse table or a segment tree over positions would.
- "Make it a queue instead of a stack." A min-queue is a different trick: two stacks, or a monotonic deque.

**Reflection links a new idea to an old one: the min stack from the lesson stores a little extra at push time so that the top always knows the answer; the undo here stores a little extra at change time so that the top of `hist` always knows how to go back. Both work because a stack only ever changes at its top.**
