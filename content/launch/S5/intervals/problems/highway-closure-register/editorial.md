## Problem

**A register of closed road gets three kinds of lines in order: `C l r` closes `[l, r)`, `O l r` opens `[l, r)`, and `Q p` asks which closed stretch holds point `p`. Closed road that overlaps or touches forms one stretch. After every `C` and `O`, print the number of closed stretches and the total closed length; for every `Q`, print the stretch `a b` or `-1`. Up to `2 · 10^4` lines, points up to `10^9`.**

```text
Input       Output
8           1 10
C 10 20     2 20
C 30 40     10 20
Q 15        1 30
C 20 30     2 26
O 18 22     -1
Q 20        22 40
Q 22        0 0
O 0 100
```

`[10, 20)` and `[30, 40)` are two stretches. Point 15 is in `[10, 20)`. Closing `[20, 30)` touches both, so all three become `[10, 40)`. Opening `[18, 22)` cuts a hole in the middle: `[10, 18)` and `[22, 40)`, 26 metres. Point 20 is now in the hole, so `-1`; point 22 is the first point of `[22, 40)`, so that stretch is printed. Finally `O 0 100` opens everything, so the register ends empty: no stretches, no closed road.

## Understand The Problem

Let's not jump to code. The lesson merged a list once and showed how to insert into a clean list and remove from it. Here both happen again and again, mixed with questions, and the register must be right after every single line.

> **Note:** In an interview, for any "keep a set of intervals while ranges are added and removed" problem, ask four things first: "do touching ranges join?", "can a remove split one range into two?", "what does a question at an end point return?" and "must I answer after every operation?". Here: yes, yes, the stretch that starts there (and `-1` at the end), and yes.

Let's break the statement into its **key parts**:

- Every range is **half-open**, `[l, r)`: point `l` is in, point `r` is not.
- **`C l r` adds** road to the closed set. Old closures inside or touching it are swallowed into one stretch.
- **`O l r` removes** road from the closed set. A stretch can lose its middle and **split into two**, or lose one end and get shorter, or disappear.
- Closed road that overlaps or **touches** is one stretch. After any operation, no two stretches touch.
- **`Q p`** asks for the stretch with `a ≤ p < b`. A point at the very end of a stretch (`p = b`) is open, unless another stretch starts there, which cannot happen because touching stretches are joined.
- We print one line for **every** operation.

Before any logic, let's write the shape of the function we will fill in:

```python
def closure_register(ops):
    # ops: list of ("C", l, r), ("O", l, r) or ("Q", p), in the order they are written
    # return: one string per operation
    #   after C or O: "count total"  (number of closed stretches, total closed length)
    #   after Q:      "a b" for the closed stretch [a, b) with a <= p < b, or "-1"
    ...
```

We do not know what goes inside yet. But we know the input, the output and the size.

### Questions about the input

- How many lines? **1 to `2 · 10^4`**, any mix of `C`, `O` and `Q`.
- What points? **0 to `10^9`.** Too many to keep one cell per metre.
- Can an `O` open road that is already open? **Yes.** Then nothing changes there.
- Can a `C` close road that is already closed? **Yes.** Then nothing changes there either, but the stretch may still grow on its other side.
- Are the operations sorted in any way? **No.** They come in time order, and the answers depend on that order.

### Questions about the method

- May we rebuild the whole list of stretches after every line? **Correct, but slow**: up to `2 · 10^4` stretches times `2 · 10^4` lines.
- May we read all operations first and work offline? **For this problem, yes in principle**, but we do not need to, and the method below also works if the lines arrive live.
- What do we need to remember between lines? **Only the current closed stretches**, as a sorted list. How they came to be (which `C` and `O` lines made them) never matters again.

### Questions about the output

- How big can the count be? Every operation adds **at most one** stretch (a `C` adds one, an `O` that splits a stretch adds one), so the count is at most the number of lines.
- How big can the total be? **At most `10^9`**, the whole road. It fits in a 32-bit `int`, but our references keep it in 64 bits for safety.
- What does a question print? **Two numbers or `-1`**, never a count.

### Questions about the order of work

- Does a `C` or an `O` change stretches far away from `[l, r)`? **No.** A `C` changes only stretches that overlap or touch `[l, r)`. An `O` changes only stretches that really overlap it.
- After an operation, can we find the stretches it touched quickly? **Yes, if the stretches are sorted**: they form one consecutive run in the sorted list.
- So can every line cost "a search plus the stretches it changes"? **Yes**, and that is the whole plan.

### Turning the story into numbers

Let's draw the register after each line of the first sample. The column on the right shows what is printed:

```text
line       closed stretches after it        printed
C 10 20    [10,20)                          1 10
C 30 40    [10,20) [30,40)                  2 20
Q 15       (no change)                      10 20
C 20 30    [10,40)                          1 30
O 18 22    [10,18) [22,40)                  2 26
Q 20       (no change)                      -1
Q 22       (no change)                      22 40
O 0 100    (none)                           0 0
```

Look at what each kind of line does. `C 20 30` removes two stretches and puts back one bigger one. `O 18 22` removes one stretch and puts back two smaller ones, the parts that stick out on each side. `O 0 100` removes everything and puts back nothing, because nothing sticks out. Questions never change anything. Every changing line has the same shape: **cut out a run of neighbouring stretches, put back at most two**.

Why not simply keep one cell per metre, mark it closed or open, and count? Two reasons. The road has up to `10^9` metres, so the array alone would need gigabytes. And even on a short road, every `C` or `O` would touch every metre of its range, and every count would walk the whole road. The stretches are a **compressed** picture of the same road: they store only where closed road begins and ends, and a long stretch costs as little as a short one.

## Coming Up With The Solution

Let's look at a few small examples first. Each one is chosen to break a wrong idea.

```text
C 0 5, C 5 9                         ->  1 5, then 1 9
```

**Why this example?** The second closure only touches the first. They must join: one stretch `[0, 9)`. A solution that joins only real overlaps prints `2 9`.

```text
C 0 100, O 40 60                     ->  1 100, then 2 80
```

**Why this example?** The opened road lies inside one stretch, which splits into `[0, 40)` and `[60, 100)`. A solution that keeps only the left part prints `1 40`.

```text
C 0 10, C 20 30, O 5 25              ->  1 10, 2 20, 2 10
```

**Why this example?** The opened road is only **partly** inside each stretch. Both must be trimmed: `[0, 5)` and `[25, 30)`. A solution that removes only stretches lying completely inside `[l, r)` changes nothing and prints `2 20`.

```text
C 10 20, Q 10, Q 19, Q 20            ->  1 10, 10 20, 10 20, -1
```

**Why this example?** Questions at the edges. Point 10 is the first closed point, 19 the last, and 20 is open. A solution that looks for a stretch starting **strictly before** `p` misses the stretch at `p = 10` and prints `-1`.

```text
C 0 10, O 10 20, O 20 30             ->  1 10, 1 10, 1 10
```

**Why this example?** Opening road that only touches a stretch, or does not touch it at all, changes nothing. A careless cut that treats touching as overlapping may produce an empty piece `[10, 10)` and print a count of 2.

```text
C 0 100, O 40 60, O 60 70, C 40 70   ->  1 100, 2 80, 2 70, 1 100
```

**Why this example?** It is the second sample, without its last question. The second `O` starts exactly where the first hole ends, so it only cuts `[60, 100)` and the hole grows to `[40, 70)`. Then `C 40 70` fills the hole exactly, touching both sides, and everything joins again.

Let's write down what we notice:

- After every line, the stretches are **disjoint**, **sorted** by start, and **no two touch**. Call this the register rule.
- Because of the register rule, the **ends are sorted too**.
- `C l r` joins exactly the stretches with **`start ≤ r` and `end ≥ l`** (touching counts). They form one consecutive run. The joined stretch is `[min(l, first start), max(r, last end))`.
- `O l r` cuts exactly the stretches with **`start < r` and `end > l`** (touching does not count). They also form one consecutive run. What survives is at most two pieces: `[first start, l)` if the first stretch sticks out on the left, and `[r, last end)` if the last stretch sticks out on the right.
- `Q p` looks at the **last stretch with `start ≤ p`**. Only that stretch can contain `p`, because every later stretch starts after `p`, and every earlier stretch ends before that one starts. It contains `p` exactly when its end is `> p`.

Why are both runs consecutive? The argument is the same for both. Take two stretches `A` and `C` in the run and a stretch `B` between them. `B` starts before `C` starts, so if `C`'s start passes the "start" test, `B`'s start passes it too. `B` ends after `A` ends, so if `A`'s end passes the "end" test, `B`'s end passes it too. So `B` is in the run. No gaps.

Why does `O` leave at most two pieces? Look at where each stretch of the run lies. The first stretch of the run has `end > l`, and every later stretch starts after the first one ends, so it starts after `l`. The last stretch of the run has `start < r`, and every earlier stretch ends before the last one starts, so it ends before `r`. So every stretch in the run, except possibly the first, starts at or after `l`, and every stretch, except possibly the last, ends at or before `r`. Only the first can stick out on the left and only the last on the right. If the run has one stretch, it can stick out on both sides: that is the split.

Does `O` keep the register rule? The left piece `[first start, l)` ends at `l`, and the road just after it, from `l`, is open now, so nothing touches it from the right. On its left, it starts where the first stretch started, which already had a real gap before it. The same holds for the right piece, mirrored. So no two stretches touch after an `O`. For `C`, the argument is the one from merging: stretches that were not joined end strictly before `l` or start strictly after `r`, and also before or after the joined run, so the gaps stay real gaps.

And why can a question look at only one stretch? Suppose `p` is in some stretch `S`. Then `S` starts at or before `p`. Any stretch after `S` in the list starts after `S` ends, so after `p`; it is not "the last stretch with start `≤ p`" unless it is `S`. Any stretch before `S` ends before `S` starts, so before `p`; it cannot contain `p`. So if `p` is closed at all, the last stretch with start `≤ p` is the one that contains it, and if that stretch does not contain `p`, no stretch does.

### Brute force

The first correct idea keeps the stretches in a list and, for every `C` or `O`, builds a whole new list by walking all stretches:

```python
def closure_register(ops):
    blocks, out = [], []
    for op in ops:
        if op[0] == "Q":
            p = op[1]
            hit = [f"{a} {b}" for a, b in blocks if a <= p < b]
            out.append(hit[0] if hit else "-1")
            continue
        kind, l, r = op
        nb = []
        if kind == "C":
            placed = False
            for a, b in blocks:
                if b < l:                      # ends before: keep
                    nb.append((a, b))
                elif a > r:                    # starts after: keep, after the new one
                    if not placed:
                        nb.append((l, r)); placed = True
                    nb.append((a, b))
                else:                          # overlaps or touches: swallow
                    l, r = min(l, a), max(r, b)
            if not placed:
                nb.append((l, r))
        else:
            for a, b in blocks:
                if b <= l or a >= r:           # no real overlap: keep
                    nb.append((a, b))
                else:                          # keep only what sticks out
                    if a < l: nb.append((a, l))
                    if b > r: nb.append((r, b))
        blocks = nb
        out.append(f"{len(blocks)} {sum(b - a for a, b in blocks)}")
    return out
```

This is correct: each rule is exactly the one we wrote down. But every line walks the whole list. With `2 · 10^4` lines and a list that stays thousands of stretches long, that is about `2 · 10^8` steps, which takes many seconds in Python and is wasteful in any language. (Our `brute.py` is even simpler and slower: it replays every operation from the start for every line, cell by cell. It is meant only for tiny tests, to check the others.)

What is wasted? A `C` or `O` changes one run of neighbouring stretches, usually short. The rebuild copies every other stretch unchanged, and recomputes the total from scratch, adding thousands of lengths that did not change. A question walks the list from the start to find one stretch, when the list is sorted and a binary search would do.

### Optimal

Keep the stretches in a sorted structure keyed by start: `std::map<int, int>` in C++, `TreeMap<Integer, Integer>` in Java, or two parallel sorted lists `starts` and `ends` in Python, C and JavaScript. Keep the count and the total as running numbers, and change them only by what each line changes.

```text
C l r:
    hi = number of stretches with start <= r                  # upper bound
    lo = hi; while lo > 0 and ends[lo - 1] >= l: lo -= 1       # the run that overlaps or touches
    if lo < hi: l = min(l, starts[lo]); r = max(r, ends[hi - 1])
    total -= lengths of stretches lo .. hi - 1
    replace stretches lo .. hi - 1 by [l, r); total += r - l

O l r:
    hi = number of stretches with start < r                   # lower bound
    lo = hi; while lo > 0 and ends[lo - 1] > l: lo -= 1        # the run that really overlaps
    pieces = []
    if lo < hi and starts[lo] < l:   pieces += [starts[lo], l)   # sticks out on the left
    if lo < hi and ends[hi - 1] > r: pieces += [r, ends[hi - 1]) # sticks out on the right
    total -= lengths of stretches lo .. hi - 1; total += lengths of pieces
    replace stretches lo .. hi - 1 by pieces

Q p:
    i = (number of stretches with start <= p) - 1
    if i >= 0 and ends[i] > p: print starts[i], ends[i]  else print -1
```

Compare the two searches. `C` counts starts **`≤ r`** and walks while ends are **`≥ l`**, so touching stretches join. `O` counts starts **`< r`** and walks while ends are **`> l`**, so a stretch that only touches the opened road is left alone. These four comparisons are the whole difference between the two operations, and between right and wrong answers at the edges.

Why is it fast? Count stretches being born and dying. A `C` creates one stretch. An `O` creates at most two, and it removes at least one whenever it creates any; to be careful, say it creates at most two. So over `q` lines at most `2q` stretches are ever created. Every step of a walk removes one stretch, and a stretch can be removed only once after it is created. So all the walks together take at most `2q` steps, whatever the lines look like. This is **amortized** counting: a single line can be expensive (an `O` across the whole road removes everything), but it can only be expensive by removing stretches that earlier lines paid to create.

Let's count it on the first sample. The lines create stretches as follows: `C 10 20` one, `C 30 40` one, `C 20 30` one, `O 18 22` two, `O 0 100` none. That is five stretches created. The removals are: `C 20 30` two, `O 18 22` one, `O 0 100` two. That is five removals, never more than the five created. Questions create and remove nothing. However the lines are arranged, removals can never overtake creations, and creations are at most two per line.

With a balanced tree, each search, insert and remove costs `O(log q)`, so the whole register costs `O(q log q)`. With sorted lists, the searches are `O(log q)` too, but inserting or deleting in the middle of a list moves the elements after it, up to `O(q)` per line. For `2 · 10^4` lines that is at most about `4 · 10^8` element moves, done by fast block copies (`memmove` in C, the slice assignment `starts[lo:hi] = ...` in Python, `splice` in JavaScript). In practice it takes a small part of a second. We say so honestly in the complexity section.

Let's run it by hand on the first sample, from index 0. We show the two lists after each line:

```text
line       search                           run      put back            starts / ends after          printed
C 10 20    hi = 0                           none     [10,20)             [10] / [20]                  1 10
C 30 40    hi = 1; 20 >= 30? no             none     [30,40)             [10,30] / [20,40]            2 20
Q 15       start <= 15: index 0; 20 > 15    -        -                   same                         10 20
C 20 30    hi = 2; 40 >= 20, 20 >= 20       0 .. 1   [10,40)             [10] / [40]                  1 30
O 18 22    hi = 1 (10 < 22); 40 > 18        0        [10,18) [22,40)     [10,22] / [18,40]            2 26
Q 20       start <= 20: index 0; 18 > 20?   -        -                   same                         -1
Q 22       start <= 22: index 1; 40 > 22    -        -                   same                         22 40
O 0 100    hi = 2; 40 > 0, 18 > 0           0 .. 1   nothing             [] / []                      0 0
```

Three moments deserve a closer look.

At `C 20 30`, the run is found by `start ≤ 30`, which includes `[30, 40)` because its start is exactly 30, and by `end ≥ 20`, which includes `[10, 20)` because its end is exactly 20. Both stretches only touch the new closure, and both join.

At `O 18 22`, the run is the single stretch `[10, 40)`. It sticks out on both sides: on the left `10 < 18`, so `[10, 18)` survives; on the right `40 > 22`, so `[22, 40)` survives. One stretch out, two in: the count goes from 1 to 2, and the total from 30 to `8 + 18 = 26`.

At `Q 20`, the last stretch with `start ≤ 20` is `[10, 18)`, and its end 18 is not `> 20`. So point 20 is open: `-1`. At `Q 22`, the last stretch with `start ≤ 22` is `[22, 40)`, which starts exactly at 22. An upper bound (`≤`) finds it; a lower bound (`<`) would find `[10, 18)` and wrongly print `-1`.

Now the second sample:

```text
line       run                 put back              stretches after         printed
C 0 100    none                [0,100)               [0,100)                 1 100
O 40 60    [0,100)             [0,40) [60,100)       [0,40) [60,100)         2 80
O 60 70    [60,100) only       [70,100)              [0,40) [70,100)         2 70
C 40 70    [0,40) [70,100)     [0,100)               [0,100)                 1 100
Q 100      -                   -                     same                    -1
```

At `O 60 70`, the stretch `[0, 40)` ends at 40, and the walk asks `40 > 60`: no, so it stops; only `[60, 100)` is cut, and only on the left, so `[70, 100)` survives. At `C 40 70`, the new closure touches `[0, 40)` at 40 and `[70, 100)` at 70, and all three join. At `Q 100`, the stretch `[0, 100)` ends at 100, so point 100 is open.

A **wrong turn** worth seeing: when writing `O`, it is natural to think of the usual picture, a hole opened somewhere **across** the edge of a stretch, and to keep "the part on the left". That code passes many tests. It fails exactly when the hole is in the **middle** of one stretch, where two parts survive. The lesson: for every cut, ask "how many pieces can be left?", and the answer for an interval minus an interval is zero, one or two.

A second wrong turn is to treat `O` like a filter: "remove every stretch that lies inside `[l, r)`". It handles stretches that are fully covered, and silently ignores stretches that are only partly covered, which keep their full length. The register looks plausible and is wrong by exactly the road that should have opened at the edges. The third example above catches it.

A third wrong turn comes from the lesson's sweep. It is tempting to treat `C l r` as `+1` on `[l, r)` and `O l r` as `−1` on `[l, r)`, and call a point closed when its sum is positive. But closing is not counting. Closing road twice and opening it once must leave it **open**, because one `O` opens it whatever happened before; with `+1 +1 −1` the sum is still 1, and the point looks closed. And opening road that was never closed would push the sum below zero, so a later `C` would leave it at 0, "open", when it must be closed. The register is a **set** of closed points, not a count of closures. That is why we store stretches and cut them, instead of adding and subtracting.

There is also an **offline** method, if all lines are known in advance: cut the road at every `l`, `r` and `p` that appears, and keep a segment tree over those cells with "set to closed" and "set to open" range updates, storing in each node the number of stretches and the closed length (and whether its left and right ends are closed, to join neighbours). It is a heavier tool, `O(q log q)` as well, and it is the right choice if the questions become harder, for example "how much closed road is there inside `[x, y)`?". For our questions, the sorted list of stretches is enough.

## Writing The Solution

If the examples and the pseudocode are done, the code is short. Some sanity checks before we write:

- Does `C` use **`start ≤ r`** and **`end ≥ l`**, so touching stretches join? Yes.
- Does `O` use **`start < r`** and **`end > l`**, so touching stretches are left alone? Yes.
- Does `O` keep **both** sticking-out parts, the left one from the first stretch and the right one from the last stretch? Yes.
- Is the new end of a `C` the **largest** of `r` and the run's last end? Yes: a closure can end inside a stretch.
- Does `Q` use the last stretch with **`start ≤ p`** and then check **`end > p`**? Yes.
- Is the total changed by subtracting every removed length and adding every new length, never recomputed from scratch? Yes.
- Is exactly one line printed per operation, including an `O` that changes nothing? Yes.

In C++ the stretches live in a `map<int, int>`. `closeRoad` walks left with `prev(it)` from `upper_bound(r)`, and `openRoad` walks left from `lower_bound(r)`; both use the iterator returned by `erase`, which is the safe next place to look from. The two surviving pieces of an `O` are remembered first and inserted after the walk, so the walk never meets them. Java does the same with `floorEntry(r)` for `C` and `lowerEntry(r)` for `O`, asking again after each removal; a question uses `floorEntry(p)`. Python and JavaScript use two parallel lists with slice replacement; C uses two arrays and `memmove`.

In Python, `starts[lo:hi] = [l]` replaces the run with one element in a single step, and `starts[lo:hi] = []` deletes the run; the list shifts the elements after it by itself. Both lists must always be changed with the same `lo` and `hi`, or the starts and ends stop matching. Writing the two slice assignments next to each other, as the reference does, makes that easy to check. In JavaScript, `splice(lo, hi − lo, ...pieces)` does the same.

Let's also follow the C++ walk for `O 18 22` on the map `{10: 40}`. `lower_bound(22)` is the end of the map, because no stretch starts at 22 or later. `prev(it)` is the stretch `10: 40`. Its end 40 is `> 18`, so it is cut: its start 10 is `< 18`, so the left piece `[10, 18)` is remembered; its end 40 is `> 22`, so the right piece `[22, 40)` is remembered. The stretch is erased, and the walk stops at the beginning of the map. Then both pieces are inserted. If the right piece had been inserted before the walk went on, the next `prev(it)` could have met it.

[[code-tabs]]

> **Note:** In C++, never use an iterator after erasing what it points to. `it = blocks.erase(p)` takes the iterator that `erase` returns. Also do not insert the surviving pieces **during** the walk: a piece `[r, end)` inserted early would be found again by the next `prev(it)` and cut again. Remember the pieces, finish the walk, then insert.

The `main` part reads `q`, then for each line a letter and one or two numbers, calls the function once with all operations, and prints the lines it returns. In C, `main` reads and answers each line directly, calling `close_road` or `open_road` and printing the count and total, or answering the question with one binary search.

## Testing / Reflection

Let's watch the first sample: each line and what it prints.

[[visual:closure-register-dry-run]]

### What is the time complexity?

With a balanced tree, every line costs one or two searches, `O(log q)`, plus `O(log q)` for each stretch it removes or inserts. At most `2q` stretches are ever created, so at most `2q` are ever removed. The time complexity is **`O(q log q)`**. With sorted lists the searches are the same, but each line may move up to `O(q)` list elements, so the worst case is `O(q^2)` element moves, done by fast block copies.

```text
method                                q = 2 * 10^4
replay every line from the start      far more than 10^10 steps
rebuild the whole list every line     about 2 * 10^8 steps
ordered map, touch only the run       about 10^6 steps
```

### What is the space complexity?

`O(q)`: there are never more stretches than lines.

### How to check an answer by hand

After any line, draw the road and shade it line by line from the start: shade for `C`, unshade for `O`. Then read the shaded runs from left to right, joining runs that touch. That gives the stretches, their count and their total. For a question, look at the drawing at point `p`: shaded means print its run, unshaded means `-1`, and remember that the point `b` at the end of a run is unshaded. Two quick checks need no drawing. A `C` can never lower the total, and an `O` can never raise it. And the count can go up by at most one per line: a `C` adds one stretch, and an `O` turns one stretch into at most two.

### Interesting observations

- `C` and `O` are mirror images. `C` joins a run into one stretch; `O` cuts a run down to at most two. Both find the run the same way, with different `<` and `≤`.
- An `O` that changes nothing still prints a line. So does a `C` that closes road that was already closed: the line repeats the count and the total.
- The register never needs to know which `C` closed which road. That is why it can forget history and keep only stretches, which is what makes it small.
- A question is the cheapest line: one binary search and one comparison. Even a register of only questions costs `O(q log q)`, and it never changes the lists, so questions can never make later lines slower.
- If the road were closed at whole metres with both ends included, `[l, r]`, touching would mean `start ≤ r + 1` and `end ≥ l − 1` in `C`, and the pieces of `O` would be `[first start, l − 1]` and `[r + 1, last end]`. Every comparison moves by one.
- A question before any `C` simply prints `-1`. The binary search on an empty list returns 0, so `i = −1`, and the code never reads outside the lists. It is worth testing anyway: empty structures are where index bugs hide.
- The worst case for the list version is many short stretches and lines that keep inserting near the front. Our tests include registers that grow to thousands of stretches and then get cut by long `O` lines.
- The same structure answers "what is the first open point at or after `p`?": if `p` is in a stretch `[a, b)`, it is `b`; otherwise it is `p`. Because touching stretches are joined, `b` is always open.
- A `C` followed by an `O` of the same range does not always undo the `C`. If part of the range was closed before the `C`, the `O` opens that part too. The register stores the result, not the history, so it cannot tell the parts apart.
- The order of lines matters for the answers along the way and at the end: `C 0 10` then `O 0 10` leaves the road open, while `O 0 10` then `C 0 10` leaves it closed.

### Common mistakes

- Joining only real overlaps in `C`, so touching stretches stay apart.
- Treating touching as overlapping in `O`, which can create an empty piece `[x, x)` and spoil the count.
- Keeping only one sticking-out part in `O`, so a hole in the middle of a stretch loses the right part.
- Removing only the stretches completely inside `[l, r)` in `O`, so partly covered stretches keep their full length.
- Using the run's first end instead of the largest end when `C` joins, so a closure inside a long stretch shortens it.
- Answering `Q p` with the last stretch that starts **before** `p`, so a stretch starting exactly at `p` is missed.
- Inserting the pieces of an `O` during the walk in C++ or Java, so the walk finds and cuts them again.
- Recomputing the total from all stretches after every line: correct, but `O(q)` per line.
- Counting closures with `+1` and `−1` instead of keeping a set: a second `C` on closed road and one `O` would leave the road looking closed.
- Printing nothing for an `O` that changes nothing, so every later answer is printed on the wrong line.

How sure can we be? A **stress test**: thousands of random registers with up to 10 lines on a road of length 20 to 40, where most end points and questions are aimed at ends of existing stretches, compared line by line with the brute force that replays the whole register. The touching bug fails within a few registers, and the right-part bug and the lower-bound bug within a few dozen.

Why aim the random tests at existing ends? Because a random point on a road of length `10^9` almost never lands exactly on the end of a stretch, and every rule that separates right from wrong here lives exactly at the ends: touching closures, a hole that starts where a stretch starts, a question at the first or the last point. A generator that picks most of its numbers from the ends it has already used makes those moments common instead of rare. Our generator does that in its `edges` mode, and mixes it with long cuts, long closures and many short stretches in the other modes.

### Edge cases our tests check

One line; a `Q` on an empty register; two closures that touch; a hole cut in the middle of one stretch; an `O` that trims two stretches from inside; an `O` that touches a stretch without overlapping it; a `C` that fills a hole exactly; questions at the first point, the last point and the end of a stretch; the whole road `[0, 10^9)` closed and opened; `2 · 10^4` lines that build thousands of stretches and then cut them, where rebuilding the list on every line is too slow.

### Interview follow-ups

- "Also print the longest closed stretch after each line." Keep a multiset of stretch lengths next to the map; every removal and insertion updates it, and the largest is at its end.
- "How much closed road is there inside `[x, y)`?" With a sorted list, find the run of stretches that overlap `[x, y)` and add their clipped lengths; with prefix sums of lengths kept in a Fenwick tree, this becomes `O(log q)`.
- "Each closure has a reason code, and an `O` may only open road closed for a given reason." Then closures with different reasons can overlap, and each reason needs its own register; a point is closed if any register has it closed.
- "Closures expire automatically after `T` minutes." Every closure becomes a `C` now and an `O` later; put the future `O` lines in a priority queue by time and apply the due ones before each new line. But careful: an automatic `O` must only open road that this closure closed and no newer closure kept closed, which needs counting closures per point, not a set of stretches.
- "There are `10^6` lines." Switch the list version to a real balanced tree (or, in Python, a sorted-list library); the tree version is fine as it is.
- "Undo the last line." Store, for every line, the run it removed and the stretches it inserted; undoing puts the old run back. Each undo costs as much as the line it undoes.
- "Print the closed stretches themselves at the end of the day." Walk the map or the lists in order; they are already sorted and joined.
- "Questions ask for the nearest closed point to the left of `p`." Take the last stretch with start `≤ p`: if it contains `p`, the answer is `p`; otherwise it is that stretch's end minus one metre, or none if there is no such stretch. One more binary search, no new structure.

**Reflection links a new idea to an old one: the lesson inserted into a clean list and removed from it once; here both happen again and again on a sorted map, and the same picture serves both, a run of neighbouring stretches found by one search and a short walk, where `≤` joins touching road for a close, `<` spares it for an open, and amortized counting shows that all the walks together cost no more than the stretches that were ever created.**
