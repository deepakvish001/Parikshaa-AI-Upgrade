## Problem

**A cricket scorer has four buttons: a new ball (`run x` or `out`), `undo` and `redo`. A new ball makes every taken-back ball forgotten. After every button, print the score as `runs/wickets`, with each button in O(1).**

```text
Input      Output
8          4/0
run 4      10/0
run 6      10/1
out        10/0
undo       4/0
undo       10/0
redo       11/0
run 1      11/0
redo
```

Two undos take back the wicket and the 6. `redo` brings the 6 back. `run 1` is a new ball, so the taken-back wicket is forgotten, and the last `redo` does nothing.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For undo and redo, three questions decide everything: "what does undo do when there is nothing to undo?" (nothing), "what does redo do after a new action?" (nothing: the taken-back actions are forgotten), and "can I press undo many times in a row?" (yes, each press goes one ball further back).

Let's break the statement into its **key parts**:

- The **score** is two numbers: runs and wickets. Both start at 0.
- A **new ball** changes the score, and it becomes the newest ball that undo can take back.
- `undo` takes back the **newest** ball that is still counted. Pressed again, it takes back the one before it, and so on.
- `redo` brings back the **most recently** taken-back ball. Pressed again, the one taken back before that.
- A **new ball forgets** every taken-back ball.
- `run 0` is a real ball. It changes nothing on the scoreboard, but it can be undone and redone like any other.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
int score = 0, wk = 0;

void newAction(int a);   // a = 0..6 runs, or 7 for a wicket
void undo();
void redo();
```

We don't know every line yet. But we know the score lives in two counters, and every function changes them by one ball at a time.

### Questions about the input

- Can `undo` be the very first button? **Yes.** Then nothing happens.
- Can `redo` come when nothing was taken back? **Yes.** Nothing happens.
- Can wickets go past 10? **Yes**, it is practice; the app just counts.
- How many buttons? **Up to `5 · 10^4`.**

### Questions about the output

- Do we print after **every** button, even one that did nothing? **Yes.**
- What is the format? `runs/wickets`, like `10/1`.
- Can the score go below `0/0`? **No.** Undo only takes back balls that were counted.

### What exactly is "the newest ball still counted"?

It is easy to say, and easy to get wrong. After `run 1, run 2, undo, run 3`, the counted balls are 1 and 3, in that order; the 2 is gone for good. So the newest counted ball is 3, and an undo now takes back the 3, not the 2. "Newest" means newest among the balls **still counted**, in the order they were counted, and a redone ball counts as counted again at the moment of the redo. Keeping that order by hand is exactly what a stack does for us.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
run 2, run 4, undo, redo, undo, undo, redo   ->  2/0 6/0 2/0 6/0 2/0 0/0 2/0
```

**Why this example?** Undo and redo of the same ball, back and forth. After two undos everything is gone, and a redo brings back the **older** ball 2 first, because it was taken back last.

```text
run 3, undo, out, redo   ->  3/0 0/0 0/1 0/1
```

**Why this example?** The 3 was taken back, then a new ball came. The redo must **not** bring back the 3. If it did, the score would show a 3 that the scorer threw away.

```text
run 5, undo, undo, redo, redo   ->  5/0 0/0 0/0 5/0 5/0
```

**Why this example?** Extra presses. The second undo and the second redo have nothing to work on, and must change nothing and not crash.

We will use the first sample for the hand run: it has new balls, two undos, a redo, and a new ball that clears the way forward.

Some observations:

- Undo always needs the **newest** counted ball. The balls are taken back in the reverse order they came. That is **LIFO**: a stack of counted balls.
- Redo always needs the **newest taken-back** ball. Again LIFO: a second stack.
- An undo moves one ball from the first stack to the second. A redo moves one ball back. **Balls only move between the two tops.**
- A new ball starts a new future. The second stack holds the old future, so it must be **emptied**.

### Brute force

Keep the whole history as a list, plus a pointer `done` to how many balls are counted right now:

- a new ball: cut the list after position `done`, append the ball, and move `done` forward;
- `undo`: move `done` one step back (not below 0);
- `redo`: move `done` one step forward (not past the end of the list).

After every button, add up the first `done` balls from scratch to get the score.

```python
s = sum(a for a in hist[:done] if a >= 0)
w = sum(1 for a in hist[:done] if a < 0)
```

This is correct, and it is a good way to **check** the stack version on small tests. But adding up `done` balls after each of `q` buttons costs `O(q)` per button and `O(q^2)` in all: about `10^9` steps for `5 · 10^4` buttons.

Notice that the pointer idea already hides the two stacks: the counted part of the list is the undo stack, and the part after the pointer is the redo stack, read backwards. Cutting the list on a new ball is exactly "forget the redo stack".

### Optimal

Keep the score in two counters, and the balls in two stacks:

- `undo_st`: balls that are counted, newest on top;
- `redo_st`: balls that were taken back, the most recent on top.

Store a ball as a number `a`: `0` to `6` for runs, `7` for a wicket. Applying a ball adds `a` runs or one wicket; reversing it takes them away. Then:

- **New ball** `a`: apply it, push it on `undo_st`, and **clear** `redo_st`.
- **undo**: if `undo_st` is empty, do nothing. Else pop `a` from `undo_st`, reverse it, and push it on `redo_st`.
- **redo**: if `redo_st` is empty, do nothing. Else pop `a` from `redo_st`, apply it, and push it on `undo_st`.

```python
def new_action(a):
    global redo_st
    apply(a, 1)
    undo_st.append(a)
    redo_st = []


def undo():
    if not undo_st:
        return
    a = undo_st.pop()
    apply(a, -1)
    redo_st.append(a)


def redo():
    if not redo_st:
        return
    a = redo_st.pop()
    apply(a, 1)
    undo_st.append(a)
```

Here `apply(a, sign)` adds `sign` to the wickets if `a` is 7, and `sign * a` to the runs otherwise. One function does both directions, so "apply" and "reverse" can never disagree.

Let's run the first sample by hand. A wicket is written `W` in the stacks for reading, though the code stores 7.

```text
button   action                           undo_st      redo_st    score
run 4    apply 4, push, clear redo        4            -          4/0
run 6    apply 6, push, clear redo        4 6          -          10/0
out      apply W, push, clear redo        4 6 W        -          10/1
undo     pop W, reverse, push on redo     4 6          W          10/0
undo     pop 6, reverse, push on redo     4            W 6        4/0
redo     pop 6, apply, push on undo       4 6          W          10/0
run 1    apply 1, push, CLEAR redo        4 6 1        -          11/0
redo     redo_st is empty: nothing        4 6 1        -          11/0
```

Look at the last two lines. Before `run 1`, the wicket waited on the redo stack. The new ball cleared it. Without that clear, the last redo would have popped the wicket and printed `11/1`, a wicket that the scorer had taken back on purpose and then moved past.

And the second sample, which tests the empty cases and the dot ball:

```text
button   undo_st   redo_st   score
undo     -         -         0/0      nothing to undo
redo     -         -         0/0      nothing to redo
run 0    0         -         0/0      a dot ball is still a ball
run 2    0 2       -         2/0
undo     0         2         0/0
undo     -         2 0       0/0      the dot ball is taken back
undo     -         2 0       0/0      nothing left
redo     0         2         0/0      the dot ball comes back first
redo     0 2       -         2/0
redo     0 2       -         2/0      nothing left
```

The score is `0/0` on seven of the ten lines here, but the **stacks** are different almost every time. That is why the output alone does not tell you the state, and why the tests use many such cases.

#### Why the two stacks are always right

Think of the whole story of the innings as a line of balls, with a marker between "counted" and "taken back". The undo stack is the part before the marker, oldest at the bottom; the redo stack is the part after the marker, with the ball nearest the marker on top. Undo moves the marker one ball to the left: the ball just left of it is the top of `undo_st`, and it becomes the top of `redo_st`. Redo moves the marker one ball to the right, the reverse. A new ball throws away everything right of the marker and adds the ball at the marker. Each button keeps this picture true, so the two tops are always the balls undo and redo need.

#### The first sample as a line with a marker

Here is the same run drawn as one line of balls with a marker `|` between "counted" and "taken back":

```text
after run 4, run 6, out    4 6 W |
after undo                 4 6 | W
after undo                 4 | 6 W
after redo                 4 6 | W
after run 1                4 6 1 |          (W is thrown away)
after redo                 4 6 1 |          (nothing right of the marker)
```

Left of the marker is `undo_st` read from the bottom. Right of the marker is `redo_st` read from the top. Every button either moves the marker by one ball or cuts the line at the marker and adds one ball. Once you see this picture, the three rules write themselves.

#### Checking against the brute force

The brute force with a list and a pointer is slow, but it is easy to trust, because it follows the picture above literally. A good habit is to run both on a few hundred random small tests and compare the outputs. If they ever differ, print the stacks next to the list and the pointer at that button; the mistake is almost always in the moment the redo stack is cleared, or in a redo that forgets to push back.

### Wrong turns worth seeing

**Not clearing the redo stack.** Everything else works, and most simple tests pass. It fails only on the pattern "undo, then a new ball, then redo", which brings back a ball from a future that was thrown away. In the first sample it prints `11/1` at the end. **Lesson: a new action starts a new branch. The old redo stack belongs to the old branch.**

**Redo that does not push back on the undo stack.** The ball is counted again, but undo does not know about it. The next undo then takes back an **older** ball, and the redone one can never be taken back. With `run 2, run 4, undo, redo, undo` the last undo should take back the redone 4 and show `2/0`. This version still has only the 2 on its undo stack, so it takes back the 2 and shows `4/0`. **Lesson: undo and redo must be exact mirror images: each pops from one stack and pushes on the other.**

**Popping an empty stack.** `undo` as the first button is allowed. In C++, `back()` or `pop_back()` on an empty `vector` is **undefined behaviour**; in Java, `ArrayDeque.pop()` throws `NoSuchElementException`. **Lesson: check `empty()` first, in both undo and redo.**

> **Note:** A real editor stores more in each action than our single number: a deleted piece of text, for example, must be saved so undo can put it back. The rule is the same: each action must carry **enough to reverse itself**. Our balls are easy because a ball's runs and wicket are known from the ball alone.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a new ball **clear** the redo stack? Yes.
- Do undo and redo both **check for empty** first? Yes.
- Does redo **push back** on the undo stack? Yes.
- Does `run 0` go on the undo stack like any ball? Yes.
- Do we print the score after **every** button? Yes.

In C++ the stacks are `vector<int>`, and `clear()` empties the redo stack. In Java and C they are plain `int` arrays with sizes `uz` and `rz`; clearing the redo stack is just `rz = 0`. In Python and JavaScript we put a new empty list in place of the old one. All three ways are O(1) (or, for `vector::clear` on ints, cheap enough: every element was pushed once).

[[code-tabs]]

Notice how short this part is. The real work was in thinking about which stack each button touches, and in what order.

## Testing / Reflection

Let's watch the code on the first sample: balls move between the two stacks, and the new ball empties the redo stack.

[[visual:nets-undo-dry-run]]

### What is the time complexity?

Each button does a constant number of pushes, pops and additions. Clearing the redo stack can drop many balls at once, but each ball was pushed on the redo stack by one undo, so all clears together cost at most the number of undos. The time complexity is `O(q)` in all, `O(1)` per button on average.

### What is the space complexity?

Each new ball is on exactly one of the two stacks, or was forgotten. So both stacks together hold at most `q` balls: `O(q)`.

### Interesting observations

- At any moment `len(undo_st) + len(redo_st)` is the length of the current "line of balls" from our picture.
- The score could be computed from `undo_st` alone, by adding it up. We keep counters so that we never have to.
- A `run 0` is invisible on the scoreboard but very visible to undo. Tests with dot balls catch solutions that skip "empty" actions.
- Two balls with the same runs are still two different balls. Our stacks store values, which is enough here, because reversing a 4 is the same for every 4.
- The redo stack is only ever filled by undo. So if a test has no undo at all, the redo stack stays empty and every redo prints the same score as the line before.

### A quick sanity check on any output

Two facts let you check an answer by eye. First, a line can differ from the line before it by one ball only: at most 6 runs, or exactly one wicket, up or down. Second, if a `redo` comes right after a `run` or `out` button, it must print the same score again. If either fact fails on your output, look at the clear of the redo stack and at the size of each change.

### Common mistakes

- Not clearing the redo stack on a new ball.
- Clearing the redo stack on **undo** too: then redo never has anything to do.
- Redo that does not push back on the undo stack.
- Undo or redo on an empty stack.
- Treating `run 0` as "no ball" and not pushing it.
- Printing only when the score changes, instead of after every button.

### How the tests catch each wrong idea

- The `branch` tests repeat "balls, some undos, one new ball, some redos": a redo stack that is not cleared brings back old balls there.
- The `zigzag` tests undo everything and more, redo everything and more, then undo again: a redo that does not push back fails at that last undo, and an unchecked undo crashes on the extra presses.
- The minimal tests start with `undo` and with `redo`.

### Edge cases our tests check

Undo and redo on nothing, a single wicket taken back, full walks back and forth, extra undos and redos, wickets only, dot balls, the same runs before and after a clear, `5 · 10^4` buttons with almost only new balls, and long zigzags.

### Interview follow-ups

- "Limit undo to the last 100 balls." The undo stack becomes a deque: push on one end, drop the oldest from the other.
- "Show the whole redo list." It is just `redo_st` read from top to bottom.
- "Undo the last `k` balls at once." Repeat undo `k` times; it is `O(k)`, and it stops early if the undo stack runs out.
- "Support many branches (undo, new ball, then go back to the old branch)." That needs a tree of states instead of two stacks; editors call it an undo tree.

**Reflection: undo and redo look like two features, but they are one line of actions with a marker in it. The two stacks are the two halves of that line, and every button moves the marker by one place or cuts the line at it.**
