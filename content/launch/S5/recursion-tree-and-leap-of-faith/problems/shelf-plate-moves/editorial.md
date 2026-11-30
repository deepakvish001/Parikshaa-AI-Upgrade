## Problem

**Move a stack of `n` plates from shelf `src` to shelf `dst`, one top plate at a time, never a bigger plate on a smaller one, using the third shelf as a helper. Print the number of moves and then every move.**

```text
Input      Output
1          7
3 A C      plate 1: A -> C
           plate 2: A -> B
           plate 1: C -> B
           plate 3: A -> C
           plate 1: B -> A
           plate 2: B -> C
           plate 1: A -> C
```

Three plates go from `A` to `C`. The two small plates first make room on `B`, the big plate goes across, and the two small plates follow it. That is 3 + 1 + 3 = 7 moves.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is: "is the answer unique?" If several shortest ways existed, the judge would need a special checker. Here there is only one, so we must print exactly that one.

Let's break the statement into its **key parts**:

- There are **three shelves**: `A`, `B`, `C`. Two of them are named in each test (`src` and `dst`); the **third one is the helper** `via`.
- Plates have sizes `1` to `n`. Plate `1` is the **smallest** and is on top.
- One move takes **one top plate** and puts it on another shelf.
- A plate may never sit on a **smaller** plate.
- We print the **count first**, then the moves. This is important: we only know the full list after we have made it, so the moves must be **collected**, not printed at once.
- `movePlates` must be **recursive**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int movePlates(int n, char src, char dst, char via, string& moves) {
    // base case: one plate
    // recursive case: make room, move plate n, bring the rest back
    // return how many moves were made
}
```

We don't know every line yet. But we know it takes the number of plates and the three shelf names, adds lines to `moves`, and returns a count.

### Questions about the input

- Can `n` be 1? **Yes.** Then the answer is a single move.
- How big is `n`? **At most 15.**
- Are `src` and `dst` always different? **Yes.**
- Do we get the helper in the input? **No**, we work it out: it is the letter that is not `src` and not `dst`.
- How many tests? **At most 3.**

### Questions about the output

- How many lines does one test print? **One count line plus one line per move.**
- How big can the output get? For `n = 15` there are 32767 moves, about 16 characters each: roughly half a megabyte. That is why the total over one file is capped at 40000 moves.
- Is there more than one correct list of moves? **No.** We will prove it below.

### Questions about the rules

- Can a plate wait on any shelf, even `src` again? **Yes**, as long as it is not on a smaller plate.
- Can we lift two plates together? **No**, one top plate per move.

> **Note:** Small questions like "is the helper given or computed?" look silly, but they decide the very first line of `main`. One changed answer changes the program.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1, A to C
plate 1: A -> C                      1 move
```

**Why this example?** It is the base case. One plate has no rule to break: it goes straight across.

```text
n = 2, A to C (helper B)
plate 1: A -> B
plate 2: A -> C
plate 1: B -> C                      3 moves
```

**Why this example?** It is the smallest case where the rule "never big on small" matters. Plate 2 is under plate 1, so plate 1 must get out of the way first, and the only free place that is not `C` is the helper `B`.

```text
n = 3, A to C (helper B)
plate 1: A -> C
plate 2: A -> B
plate 1: C -> B                      the top 2 plates are now on B
plate 3: A -> C                      the big plate crosses
plate 1: B -> A
plate 2: B -> C
plate 1: A -> C                      the top 2 plates are now on C
                                     7 moves
```

**Why this example?** It is the first case where a smaller job hides inside the bigger one. Look at the first three moves: they are exactly "move 2 plates from `A` to `B`". The last three are "move 2 plates from `B` to `C`". In between, plate 3 moves once.

We will use `n = 3` from `A` to `C` for the hand run and the dry run: it is big enough to show the pattern twice and small enough to keep in your head.

Some observations:

- **Plate `n` moves at some moment.** At that moment it must be the top of `src` (so plates `1` to `n − 1` are not on `src`) and `dst` must have no smaller plate (so plates `1` to `n − 1` are not on `dst`). So **all `n − 1` smaller plates are on the helper**.
- The smaller plates never care about plate `n`. Plate `n` is bigger than all of them, so any of them may sit on it. For the small plates, a shelf with only plate `n` on it is **as good as an empty shelf**.
- So the job "move `n` plates" contains the job "move `n − 1` plates" twice: once to the helper and once from the helper to `dst`.

### Brute force

The first idea many people have is to **search**: try every legal move, then every legal move after that, and stop when all plates are on `dst`. A breadth-first search over the positions finds the shortest list. Each plate can be on one of 3 shelves, so there are `3^n` positions. For `n = 6` that is 729, fine. For `n = 15` it is about 14 million positions, each with up to 6 moves to try, and we must also remember how we reached each one. That is too slow and too heavy, and it hides the structure we just found.

A simpler correct idea is to do the recursion **by hand with an explicit stack**. We keep a list of jobs. A job is either "move `k` plates from `a` to `b` using `c`" or "move plate `k` from `a` to `b` now". We pop a job; if it is a big job, we replace it by its three parts, pushed in reverse order so they run in the right order:

```python
stack = [("move", n, src, dst, via)]
while stack:
    job = stack.pop()
    if job[0] == "one":
        record the move of plate job[1]
    else:
        _, k, a, b, c = job
        if k > 0:
            stack.append(("move", k - 1, c, b, a))   # runs last
            stack.append(("one", k, a, b))
            stack.append(("move", k - 1, a, c, b))   # runs first
```

This is our `brute.py`. It also keeps the three shelves as real lists and checks every move against the rules, so it is a good guard for the tests. But notice: we did not escape the recursion. We just wrote the call stack ourselves. The idea is the same; recursion only lets the language keep the stack for us.

### Optimal

Let's use the **leap of faith**. We do not try to see all 7 moves (or all 32767). We assume one thing:

> `movePlates(n − 1, a, b, c)` correctly moves the top `n − 1` plates from `a` to `b` using `c`, and returns how many moves it made.

With that promise, moving `n` plates is three lines:

1. `movePlates(n − 1, src, via, dst)`: park the `n − 1` small plates on the helper. Here `dst` is the helper of this smaller job.
2. Move plate `n` from `src` to `dst`. It is alone on `src`, and `dst` is empty.
3. `movePlates(n − 1, via, dst, src)`: bring the `n − 1` plates from the helper onto plate `n`. Now `src` is the helper.

- **Base case:** `n == 1`. Move plate 1 from `src` to `dst`. Return `1`.
- **Recursive case:** the three steps above. Return `first + 1 + second`.

```python
def move_plates(n, src, dst, via, moves):
    if n == 1:
        moves.append("plate 1: " + src + " -> " + dst)
        return 1
    first = move_plates(n - 1, src, via, dst, moves)
    moves.append("plate " + str(n) + ": " + src + " -> " + dst)
    second = move_plates(n - 1, via, dst, src, moves)
    return first + 1 + second
```

Why may we trust the smaller calls? The same reason as in any recursion: `n` gets smaller by 1 in every call, so after `n − 1` levels we reach `n == 1`, which is surely right. If the function is right for `n − 1`, the three steps above are right for `n`. That is induction, and the leap of faith is just induction read from the top.

> **Note:** The leap of faith does not mean "don't check". It means "check one level only": is the base case right, and is the combine step right if the smaller calls are right? You never need to follow the calls all the way down to believe the answer.

#### The recursion tree for n = 3

Let's draw every call for 3 plates from `A` to `C`. Each node shows the call as `(n, src -> dst, via)` and the plate it moves.

```text
                       (3, A -> C, via B)
                       moves plate 3: A -> C
                 /                            \
      (2, A -> B, via C)                (2, B -> C, via A)
      moves plate 2: A -> B             moves plate 2: B -> C
        /            \                    /            \
 (1, A -> C)     (1, C -> B)       (1, B -> A)     (1, A -> C)
 plate 1         plate 1           plate 1         plate 1
```

Read the moves **left to right in the order the calls finish their own move**: left child first, then the node, then the right child. That gives exactly the 7 lines of the sample:

```text
plate 1: A -> C     from (1, A -> C)
plate 2: A -> B     from (2, A -> B)
plate 1: C -> B     from (1, C -> B)
plate 3: A -> C     from (3, A -> C)
plate 1: B -> A     from (1, B -> A)
plate 2: B -> C     from (2, B -> C)
plate 1: A -> C     from (1, A -> C)
```

Now count the tree. Level 0 has 1 call, level 1 has 2 calls, level 2 has 4 calls. Every call makes **exactly one move** of its own. So the number of moves equals the number of calls: 1 + 2 + 4 = 7. For `n` plates the tree has `n` levels and `1 + 2 + 4 + ... + 2^(n − 1) = 2^n − 1` calls.

#### The stack frames, step by step

Here is the same run as the call stack sees it. Each line is one event; the indentation is the depth.

```text
movePlates(3, A, C, B)  calls movePlates(2, A, B, C)
  movePlates(2, A, B, C)  calls movePlates(1, A, C, B)
    movePlates(1, A, C, B)  base: plate 1 A -> C, returns 1
  movePlates(2, A, B, C)  first = 1, plate 2 A -> B, calls movePlates(1, C, B, A)
    movePlates(1, C, B, A)  base: plate 1 C -> B, returns 1
  movePlates(2, A, B, C)  second = 1, returns 1 + 1 + 1 = 3
movePlates(3, A, C, B)  first = 3, plate 3 A -> C, calls movePlates(2, B, C, A)
  movePlates(2, B, C, A)  calls movePlates(1, B, A, C)
    movePlates(1, B, A, C)  base: plate 1 B -> A, returns 1
  movePlates(2, B, C, A)  first = 1, plate 2 B -> C, calls movePlates(1, A, C, B)
    movePlates(1, A, C, B)  base: plate 1 A -> C, returns 1
  movePlates(2, B, C, A)  second = 1, returns 1 + 1 + 1 = 3
movePlates(3, A, C, B)  second = 3, returns 3 + 1 + 3 = 7
```

The deepest point has 3 frames on the stack at once. The stack never holds more than `n` frames, even though the tree has `2^n − 1` nodes: a frame is popped as soon as its call returns.

#### The count, as an equation

Let `M(n)` be the number of moves. The three steps give

```text
M(1) = 1
M(n) = M(n - 1) + 1 + M(n - 1) = 2 · M(n - 1) + 1
```

So `M(2) = 3`, `M(3) = 7`, `M(4) = 15`, and in general `M(n) = 2^n − 1`. Check: `M(n) + 1 = 2 · (M(n − 1) + 1)`, so `M(n) + 1` doubles each time, starting from 2. The function returns this count, but we could also print `2^n − 1` directly; the return value is a free self-check.

#### Why no shorter way exists, and why the way is unique

We said plate `n` must move at a moment when all `n − 1` smaller plates are on the helper. Before that moment, the small plates had to travel from `src` to the helper: at least `M(n − 1)` moves. After plate `n` arrives at `dst`, they must travel from the helper onto it: at least `M(n − 1)` more. And plate `n` moves at least once. So any solution needs at least `2 · M(n − 1) + 1` moves, which is exactly what we make. A shortest solution moves plate `n` exactly once (a second move would cost another full trip of the small plates), and both trips of the small plates must themselves be shortest. By the same argument one level down, each of those is unique, so the whole list is unique. This is why the judge can compare the output exactly.

#### A wrong turn worth seeing

When people write the second call from memory, they often swap two arguments:

```python
second = move_plates(n - 1, via, src, dst, moves)   # wrong
```

It looks symmetric and the count still comes out as `2^n − 1`, because the count does not care where the plates go. But this call moves the small plates from the helper **back to `src`**, not onto plate `n` at `dst`. For `n = 2` from `A` to `C` it prints `plate 1: B -> A` as the last move, and the stack is split across two shelves. **Lesson: for each recursive call, say out loud "from where, to where, using what", and check that the helper is the one shelf that is neither.**

A second wrong turn is in the count: "`n` plates, so `2^n` moves". The tree has `2^n − 1` nodes, not `2^n`. Off-by-one in a power of two is easy to make and easy to catch with `n = 1`: one plate is one move, not two.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the base case handle `n == 1` with one move and return `1`? Yes.
- In the first call, is the target the **helper** and the helper the **target**? Yes: `(n − 1, src, via, dst)`.
- In the second call, is the source the **helper** and the helper `src`? Yes: `(n − 1, via, dst, src)`.
- Do we print the plate number of **this call** (`n`), not the `n` of the test? Yes.
- Is the count printed **before** the moves? Yes: we collect the moves in a list, string or `StringBuilder` first.
- Is the helper computed correctly? In C++, Java and C: `'A' + 'B' + 'C' − src − dst`. In Python and JavaScript: remove `src` and `dst` from `"ABC"`.
- Is the depth safe? At most 15 frames.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, 3 plates from `A` to `C`. The frames show the base cases moving plate 1, the middle lines moving the bigger plates, and the counts coming back up as 1, 3 and 7.

[[visual:shelf-dry-run]]

### What is the time complexity?

The recursion tree has `2^n − 1` calls, and each call does a constant amount of work besides its two children: one comparison, one move written. Time = calls × work per call = `O(2^n)` per test. The time complexity cannot be better than that, because the output itself has `2^n − 1` lines. Over one file the cap of 40000 moves keeps the whole run tiny.

### What is the space complexity?

Two parts. The call stack holds at most `n` frames, so `O(n)` for the recursion. The list of moves holds `2^n − 1` lines, so `O(2^n)` for the output we must store before printing the count. If the count were printed after the moves, we could print each move at once and keep only `O(n)`.

### Interesting observations

- **Calls equal moves** here, because every call moves exactly one plate. That is why the tree is the best way to count.
- Plate 1 moves every second move: it moves `2^(n − 1)` times. Plate `k` moves `2^(n − k)` times. Plate `n` moves once.
- For odd `n`, the very first move sends plate 1 to the **target**; for even `n`, to the **helper**. You can check it in the samples: `n = 3` starts with `A -> C`, `n = 2` starts with `C -> A` (the helper).
- The output doubles with every extra plate. 15 plates already need 32767 lines. This is the difference between a recursion that makes **one** call (depth grows, tree stays a path) and one that makes **two** calls (the tree doubles every level).

### Common mistakes

- Swapping the helper and the target in the second call.
- Printing `2^n` instead of `2^n − 1`.
- Printing the test's `n` as the plate number in every move.
- Printing moves before the count.
- Hard-coding the helper as `B`, which works only for `A` to `C` and `C` to `A`.

### Edge cases our tests check

`n = 1` (one move), `n = 2` with every helper, all six `src`/`dst` pairs, even and odd `n` (different first moves), targets other than `C`, `n = 15` with 32767 moves, and three tests in one file close to the cap of 40000 moves.

### Interview follow-ups

- "Only print the count." Then it is `2^n − 1`, no recursion needed, and `n` can be large (use 64-bit numbers or big integers).
- "Which move is number `k`?" Walk down the tree: if `k` is the middle of the current range it is plate `n`; otherwise go left or right. That is `O(n)` without listing everything.
- "Do it without recursion." Use the explicit stack from the brute force, or the known pattern that plate 1 moves around the shelves in a fixed cycle.

**Reflection links a new idea to an old one: a recursion that calls itself once is a path, like the countdown and gcd of earlier chapters; a recursion that calls itself twice is a tree, and drawing that tree is how we count its calls and its work.**
