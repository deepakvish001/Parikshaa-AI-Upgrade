## Problem

**An editor has five keys: `T c` (type a letter), `D k` (delete the last `k` letters), `U` (undo), `R` (redo) and `Q p` (print the `p`-th letter, or `-`). A new edit clears the redo list. Every key must cost `O(1)`, even the undo of a delete of 60000 letters.**

```text
Input     Output
11        x
T a       b
T b       -
T c
D 2
T x
Q 2
U
U
Q 2
R
Q 3
```

`abc`, then `D 2` leaves `a`, and `T x` makes `ax`. `U` removes the `x`, the next `U` brings back `bc`. `R` deletes `bc` again, so letter 3 does not exist.

## Understand The Problem

Let's not jump to code. Undo and redo with two stacks is a well-known pattern, and the first sample would pass with it at once. The twist is the price: a single `D` can remove 60000 letters, and then `U`, `R`, `U`, `R` can bring them back and remove them 100000 times. The usual way pays for every letter every time.

> **Note:** In an interview, when you hear "undo", ask two questions: "is there redo, and what clears it?" and "how big can one edit be?". The first fixes the rules. The second tells you whether you may replay an edit letter by letter.

Let's break the statement into its **key parts**:

- The text is one line that only changes **at its end**: we type at the end and delete from the end.
- An **edit** is a `T`, or a `D` that **really** deleted something.
- `U` reverses the **newest edit not yet undone**; `R` re-does the **newest undone edit**.
- A **new edit clears** the redo list.
- `D k` with `k` larger than the text deletes **everything**; on an empty text it does **nothing** and is **not** an edit.
- `Q p` asks for one letter, counted **from 1**, or `-`.
- Every key must be **`O(1)`**.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void typeChar(char c);
void deleteLast(long long k);
void undo();
void redo();
char charAt(long long p);
// state: the text, a stack of edits to undo, a stack of edits to redo
```

We don't know every line yet. But we know that `U` and `R` move edits between two stacks, and that the text must change in `O(1)` when they do.

### Questions about the input

- Can `U` come with nothing to undo? **Yes**: nothing happens.
- Can `R` come with nothing to redo? **Yes**: nothing happens.
- Can `k` be bigger than the text? **Yes**: everything is deleted.
- Can `D` come on an empty text? **Yes**: nothing happens, and the redo list is **kept**.
- How big can `k` and `p` be? **Up to `10^9`**, far bigger than any text here.
- How many keys? **Up to `2 · 10^5`.**

### Questions about undo and redo

- After `U`, `T c`, can `R` bring back the undone edit? **No**: the new edit cleared the redo list.
- After `U`, `U`, which edit does `R` redo? **The one undone last**, the second `U`'s edit.
- Is an undo or a redo an edit? **No.** They only move edits between the two lists.

> **Note:** Writing the history as two stacks makes the rules mechanical. Every edit goes on the **undo** stack. `U` moves the top of the undo stack to the **redo** stack (reversing it). `R` moves the top of the redo stack back (doing it again). A new edit empties the redo stack. That is the whole rule set.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
T a, T b, U, T c, R, Q 3      ->  -
```

**Why this example?** It checks the "new edit clears redo" rule. After `U` the redo list holds `T b`. Then `T c` is a new edit, so the list is cleared and `R` does nothing. The text is `ac`, and letter 3 does not exist. If the list were kept, `R` would type `b` again.

```text
T a, D 5, T b, Q 1            ->  b
```

**Why this example?** `D 5` on a text of one letter deletes just that letter. If we subtracted 5 from the length, it would be `-4`, and the next `T` would write in a place that does not exist.

```text
T a, T b, T c, D 2, T x, U, U, Q 2   ->  b
```

**Why this example?** This is the trap of the fast method. `T x` writes where `b` used to be. When we undo the `D`, the `b` must be there again. We will see why this needs care.

We will use the first sample for the hand run: it has typing, a delete of 2, typing over deleted letters, two undos, a redo and three questions. Its third question also asks for a position past the end, so it checks the `-` answer as well.

Some observations:

- The text changes only at its end. So it is a **stack of letters**.
- A `D k` is "pop `k` letters", and its undo is "push the same `k` letters back". If those letters are still somewhere, we do not need to copy them.
- In an array-based stack, pop does not erase the cell; it only lowers the length. The popped letters are still sitting in the array, just outside the text.
- The only thing that can overwrite those cells is a later push, that is, a `T`. And every `T` after the `D` will be undone before the `D` can be undone, because undos go newest first.

### Brute force

The most direct idea keeps the real text and stores in each `D` edit the letters it removed.

```python
D k:  gone = text[-d:]; del text[-d:]; push ("D", gone)
U on ("D", gone):  text.extend(gone)          # O(d)
R on ("D", gone):  del text[-len(gone):]      # O(d)
```

It is correct, and it is simple. But undo and redo of a `D` cost the number of letters deleted. Our anti test types about 66000 letters, deletes them all with one `D`, and then presses `U`, `R`, `U`, `R`, ... about 130000 times. Each press moves 66000 letters: about `8 · 10^9` moves. Far too slow.

An even simpler brute force, which our checker uses on small tests, keeps **every version** of the text in a list and moves an index back and forth for `U` and `R`. It is easy to trust, but each edit copies the whole text.

| method | `T` | `D k` | `U` / `R` of a `D` | swing test |
|---|---|---|---|---|
| all versions | `O(n)` copy | `O(n)` copy | `O(1)` | out of memory and time |
| real text | `O(1)` | `O(d)` | `O(d)` | about `8 · 10^9` moves |
| `buf` + `size` | `O(1)` | `O(1)` | `O(1)` | about `2 · 10^5` steps |

Both show the problem: the cost is in **moving letters**. We need `U` and `R` to change the text without moving a single letter.

### Optimal

**The text.** Keep an array `buf` and a length `size`. The text is `buf[0..size-1]`. Cells from `size` on are not part of the text, but we never clear them.

- `T c`: write `c` at `buf[size]` and do `size += 1`.
- `D k`: let `d = min(k, size)`. If `d = 0`, do nothing (not an edit). Otherwise do `size -= d`. The `d` letters stay in `buf`, just outside the text.
- `Q p`: if `p > size` answer `-`, else `buf[p - 1]`.

**The two stacks of edits.** A `T` edit remembers the letter typed **and the letter it covered**: whatever was in `buf[size]` before (possibly a deleted letter). A `D` edit remembers `d`, how many letters it removed.

- **Undo a `T`:** `size -= 1`, and put the covered letter back into `buf[size]`.
- **Undo a `D`:** `size += d`. The letters are already there.
- **Redo a `T`:** write the typed letter at `buf[size]` again (it covers the same letter as before), `size += 1`.
- **Redo a `D`:** `size -= d`.

Every one of these is `O(1)`. A new edit empties the redo stack. Emptying can be `O(1)` (reset a counter, or make a new list), and even if it walks the list, each edit is pushed to the redo stack once per undo, so the total stays linear.

Why must a `T` save the letter it covers? Look again at `abc`, `D 2`, `T x`, `U`, `U`:

```text
after T a, T b, T c   buf [a, b, c]   size 3   text abc
after D 2             buf [a, b, c]   size 1   text a      (b, c still in buf)
after T x             buf [a, x, c]   size 2   text ax     (x covered the b: saved)
after U (undo T x)    buf [a, b, c]   size 1   text a      (b put back)
after U (undo D 2)    buf [a, b, c]   size 3   text abc
```

Without putting `b` back, the last line would read `axc`. The `D` edit trusts that its letters are still in `buf`; the `T` edits that came after it are responsible for leaving the cells as they found them.

Here is the core in Python:

```python
def type_char(c):
    old = put(c)
    undo_stack.append(("T", c, old))
    redo_stack.clear()


def undo():
    global size
    if not undo_stack:
        return
    e = undo_stack.pop()
    if e[0] == "T":
        size -= 1
        buf[size] = e[2]
    else:
        size += e[1]
    redo_stack.append(e)
```

Here `put(c)` writes `c` at `buf[size]`, grows the text by one, and returns the letter that was there before (or nothing, if the array had to grow).

Let's run it by hand on the first sample. `buf` shows all its cells; the text is the part before `size`.

```text
key    buf          size  undo stack                       redo stack      output
T a    [a]          1     [T a]                            []
T b    [a, b]       2     [T a, T b]                       []
T c    [a, b, c]    3     [T a, T b, T c]                  []
D 2    [a, b, c]    1     [T a, T b, T c, D 2]             []
T x    [a, x, c]    2     [T a, T b, T c, D 2, T x/b]      []
Q 2                                                                        x
U      [a, b, c]    1     [T a, T b, T c, D 2]             [T x/b]
U      [a, b, c]    3     [T a, T b, T c]                  [T x/b, D 2]
Q 2                                                                        b
R      [a, b, c]    1     [T a, T b, T c, D 2]             [T x/b]
Q 3                                                                        -
```

`T x/b` means "typed `x`, covered `b`". The output `x`, `b`, `-` is the expected one. Look at the `R` row: the redo of `D 2` only lowers `size` to 1. The letters `b` and `c` stay in `buf`, ready for another `U`. That is why our anti test, with 130000 `U` and `R` presses on a 66000-letter delete, costs us 130000 steps and not `8 · 10^9`.

> **Note:** The redo stack in the last row still holds `T x/b`. If the next key were `R`, it would write `x` at `buf[1]` again, covering `b` again, and save `b` again: exactly the same edit. Redo of a `T` must not invent a new covered letter; it covers whatever is there now, and that is the same letter, because everything was put back in order.

**Why is it correct?** One fact carries everything: **when an edit is undone or redone, the array looks exactly as it did right after (for undo) or right before (for redo) that edit was done.** Undos and redos go strictly newest first, like a stack, so every edit made after a given edit is undone before it. Each undo of a `T` restores the one cell its `T` changed, and a `D` changes no cell at all. So by the time we undo a `D`, the cells `buf[size..size+d-1]` hold the letters it removed. The same reasoning, run forwards, covers redo. And a new edit clears the redo stack, so a redo never meets an array that a different future has changed.

### Undo as "the opposite operation"

There is a general recipe behind every undo system: for each edit, store just enough to do its **opposite**. For `T c` the opposite is "pop one letter and restore the cell"; so we store the covered letter. For `D k` the opposite is "push the `d` letters back"; since they never left `buf`, we store only `d`. For redo, we store enough to do the edit **again**: the typed letter, or `d`. Ask yourself, for each kind of edit, "what is the smallest thing I must remember to reverse it?". The answer is the record you push. The smaller it is, the cheaper undo becomes, and here it is one letter or one number.

#### A wrong turn: forgetting the covered letter

A solution that keeps deleted letters in `buf` but does not save what a `T` covers passes most simple tests. It fails exactly on "delete, type, undo, undo": `abc`, `D 2`, `T x`, `U`, `U` gives `axc`. **Lesson: when you keep old data in place to save time, every write into that place must remember what it overwrote.**

#### A wrong turn: keeping redo after a new edit

```text
T a, T b, U, T c, R
correct:  R does nothing, text ac
wrong:    R types b again, text acb
```

No editor works like this, and the statement forbids it. **Lesson: a new edit starts a new future, so the old future (the redo stack) must go.**

#### A wrong turn: not clamping `D k`

`D 5` on a text of length 1 must delete only 1 letter. With `size -= k`, `size` becomes `-4`; in Java the next `T` writes `buf[-4]` and throws; in C++ it is undefined behaviour. The same solution also records `D` on an empty text as an edit, so a later `U` "undoes" nothing, and the redo list gets cleared when it should not. **Lesson: clamp with `d = min(k, size)`, and record only edits that changed something.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `D` only lower `size`, never erase letters? Yes.
- Does `D` with `d = 0` return without recording and without clearing redo? Yes.
- Does a `T` edit save the letter it covered? Yes, and undo puts it back.
- Does undo of a `D` just raise `size`? Yes.
- Do `T` and real `D` clear the redo stack? Yes; `U` and `R` never do.
- Does `Q p` compare `p` with `size`, with `p` up to `10^9`? Yes, as a 64-bit number in C++ and Java.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: lazy deletion, and the saved covered letter that makes lazy deletion safe. Each of the five functions is three to six lines in every language, and none of them has a loop over letters.

## Testing / Reflection

Let's watch the code on the first sample. Every key is one frame. Watch `size` move while the letters stay in `buf`, and edits travel between the two stacks.

[[visual:cyber-cafe-dry-run]]

### What is the time complexity?

Each key does a constant amount of work: one write or none, a change of `size`, and one push or pop on a stack. Clearing the redo stack costs at most the number of records it removes, and all clears together remove at most one record per undo (see below). So the time complexity is `O(1)` per key, amortised, and `O(q)` in total, against about `8 · 10^9` letter moves for the brute force on the swing tests.

### What is the space complexity?

`buf` grows only when typing reaches past its end, so it has at most one cell per `T`: `O(q)`. Each stack holds at most one record per edit: `O(q)`. In Java and C the references use fixed arrays of `2 · 10^5` cells.

### Interesting observations

- `buf` holds more than the text: it holds every letter that **might come back**. The text is a window `[0, size)` over it.
- A `D` record is a single number. It never stores letters, because the letters never leave `buf`.
- The fact that makes this safe is the same LIFO fact as in the parcel pile: undos go newest first, so an edit is undone only when everything after it has been undone.
- If the editor allowed typing in the middle of the text, the text would no longer be a stack, and this trick would fail. A rope or a gap buffer would be needed.
- The two stacks of edits never hold letters of the text, only small records. All the letters live in one place, `buf`, and every operation is a question of where the boundary `size` stands and which few cells must be restored. Separating "where the data lives" from "what the history remembers" is what keeps every key cheap.

### Common mistakes

- Really removing deleted letters and copying them back on undo: correct, but `O(k)` per undo or redo.
- Not saving the covered letter in a `T` edit.
- Keeping the redo stack after a new edit.
- Not clamping `D k`, or recording `D` on an empty text.
- Letting `U` or `R` clear the redo stack, or record a new edit.
- Redoing a `T` by pushing a brand-new edit record with a fresh covered letter read at the wrong moment: reuse the old record.
- Answering `Q p` with `buf[p - 1]` without first checking `p > size`: the cell may hold a deleted letter that is not part of the text.

### Edge cases our tests check

A question on the empty text, one letter typed and undone, the largest `k` and `p`, typing over deleted letters followed by undos, a new edit clearing redo, a delete longer than the text, `D` on an empty text keeping the redo list, chains of undos and redos, undo and redo past both ends, and the swing tests with one delete of about 66000 letters undone and redone about 65000 times each.

### A longer hand run: redo after several undos

The sample redoes once. Here are two redos in a row, to check the order. Start from `T p`, `T q`, `D 1`, then `U`, `U`, `R`, `R`, `Q 1`, `Q 2`:

```text
key    buf      size  undo stack           redo stack
T p    [p]      1     [T p]                []
T q    [p, q]   2     [T p, T q]           []
D 1    [p, q]   1     [T p, T q, D 1]      []
U      [p, q]   2     [T p, T q]           [D 1]
U      [p, _]   1     [T p]                [D 1, T q]
R      [p, q]   2     [T p, T q]           [D 1]
R      [p, q]   1     [T p, T q, D 1]      []
Q 1    -> p
Q 2    -> -
```

The redo stack gives back the edits in the reverse order of their undos, which is the original order. After both redos we are exactly where we were before the two undos. Look at the second `U`: undoing `T q` puts back what `q` had covered, which was an empty cell (shown as `_`), and the first `R` writes `q` there again. Every other undo and redo in this run was a single change of `size`, with no cell touched at all.

### Why is clearing redo cheap?

In Python, `redo_stack.clear()` has to release every record it removes, so one clear can cost a lot. But each record enters the redo stack only by an undo, and each undo is one key press. So all the clears together remove at most as many records as there were undos: `O(q)` in total. The Java and C references go further and just set the top counter to 0, which is `O(1)` every time; the old records stay in the arrays and are simply written over later. This is the same "each item is added once and removed once" argument that makes many stack algorithms linear.

### What the arrays look like in Java and C

The Java and C references keep everything in fixed arrays, as in the lesson:

```text
buf       [a][b][c][ ][ ] ...       size = 1      (text "a"; b and c kept)
undo      kind  [T][T][T][D]        typed [a][b][c][-]   covered [ ][ ][ ][-]   count [0][0][0][2]
redo      (empty: top = 0)
```

An edit is spread over four parallel arrays with the same index: its kind, the typed letter, the covered letter and the count. Moving an edit from one stack to the other copies four cells. Nothing in the program ever allocates memory after the start, which keeps the Java version fast and predictable.

### How the tests were built

The generator replays every key on a plain list model, so its `Q` keys ask about real positions: inside the text, the last letter, or just past the end. Modes make random mixes, "cover" sequences (short deletes, typing, then undos: the covered-letter trap), "redo" sequences (undos followed by new edits and redos: the clear-redo trap), "clamp" sequences (deletes longer than the text and on an empty text), and the swing tests. For the swing tests the generator writes the `U` and `R` keys directly, without replaying them, because replaying them on a list would be as slow as the brute force.

### Testing it yourself: a stress test

Compare your solution with the versions brute force on many tiny random key lists: 10 to 30 keys, letters from `a` to `c`, `k` from 1 to 4, and many `U` and `R`. Ask a `Q` after every key, for every position from 1 to the length plus 1. The three wrong turns above all show up within a few hundred random tests, and the failing list is short enough to trace with the table of `buf`, `size` and the two stacks.

### Check yourself

Work out the outputs with `buf`, `size` and the two stacks:

```text
T m, T n, D 1, T o, U, R, Q 2        ->  o
T m, D 3, U, D 1, R, Q 1             ->  -
```

In the first, `T o` covers the deleted `n`; undo puts `n` back (outside the text), redo writes `o` again. In the second, `D 3` deletes the one letter, `U` brings `m` back, `D 1` is a new edit and clears the redo stack, so `R` does nothing and the text is empty.

### Why the anti test is a swing

A slow solution is only caught by a test that makes it pay its worst price many times. For the real-text solution the worst price is one undo or redo of a huge delete. So the swing test builds the biggest delete it can (a third of all keys go into typing), and then spends every remaining key on `U` and `R`, strictly alternating, so that each key undoes or redoes that one delete. A random mix of `U` and `R` would not do this: the undos would soon wander back into the cheap `T` edits, and the slow solution would pass. When you write anti tests, first name the exact operation that is slow, then build the input that repeats it.

### The same idea elsewhere

Keeping deleted data in place and moving only a boundary is common in real software. A stack in memory "pops" by moving the stack pointer; the old values stay until something overwrites them. Many file systems "delete" a file by marking its space free, which is why undelete tools can work. And the call stack of every program works the same way: when a function returns, its frame is not erased, the stack pointer just moves up.

### Interview follow-ups

- "Add `C`, the number of letters." It is `size`, `O(1)`.
- "Make undo cancel the last `n` edits at once." Pop `n` records; each record is undone at most once per undo, so the total stays fair.
- "Allow typing at a cursor in the middle." The text is no longer a stack: use a gap buffer (two stacks, left and right of the cursor) and store the cursor position in each edit.
- "Group edits: undo a whole typed word at once." Push a marker on the undo stack at word boundaries and undo down to the marker.
- "Keep every branch of history, not just one redo line." That is an undo **tree**: each state is a node with a parent, like the frames of the lab terminal problem.

**Reflection links a new idea to an old one: the lesson's array stack lowers a counter to pop and leaves the old value in the cell; here we use those leftover values on purpose, so that undoing a big delete is just raising the counter again. The only price is one saved letter for each typing that writes over them.**
