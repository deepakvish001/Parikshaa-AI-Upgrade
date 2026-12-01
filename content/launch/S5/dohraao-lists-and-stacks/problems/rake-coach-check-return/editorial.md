## Problem

**A rake of coaches `1..n` stands in a line. `D x` sends coach `x` into a dead-end pit line, and the rake closes up. `R` brings back the coach that went in last, to its old place. `Q x` asks for the coaches just in front of and just behind `x`. Every command must be `O(1)`.**

```text
Input      Output
5 11       1 5
D 2        4 0
D 4        0 4
Q 3        1 3
R          0 2
Q 5
D 1
Q 3
R
R
Q 2
Q 1
```

After `D 2` and `D 4` the rake is `1 3 5`. `R` brings back 4, between 3 and 5. After `D 1` the rake is `3 4 5`, so 3 has nobody in front. Then `R` brings back 1 (sent last), and the next `R` brings back 2, between 1 and 3. The rake is whole again.

## Understand The Problem

This is a revision problem, so before any code let's name the tools. The story has three signals, and they point to two tools that must work together.

The first signal is **"the coaches in front of it and behind it are coupled to each other"**. A coach leaves from the **middle** of the rake, and we know exactly which coach. That is the lesson's line "remove a node you hold": a **doubly linked list**, where each coach knows both neighbours, so it can be unlinked in `O(1)`.

The second signal is **"a dead-end track: the only coach that can come out is the one that went in last"**. That is last in, first out: a **stack**. The pit line is a stack of coach numbers.

The third signal is **"it comes back to its old place"**. Where is the old place? We could store it as a position, like "third from the engine". But positions change every time another coach leaves or comes back. The clever part is to store it as **neighbours**: "behind coach `a`, in front of coach `b`". And here the stack helps us in a surprising way. Because the coaches come back in reverse order, by the time coach `x` comes back, every coach that left after it is already back. So the rake looks **exactly** as it did right after `x` left, and `a` and `b` are next to each other again.

> **Note:** In a doubly linked list, unlinking `x` changes the pointers of its neighbours, but not the pointers stored **in `x` itself**. So `x` still remembers `a` and `b`. If nothing else changed in between, two assignments put it back. This old trick has a famous name in puzzle solvers: "dancing links".

Let's break the statement into its **key parts**:

- The rake starts as `1, 2, …, n` from the engine.
- `D x`: `x` is **in the rake**. Unlink it, and push it on the pit stack.
- `R`: if the pit is **empty**, nothing happens. Else pop the top coach and link it back between its old neighbours.
- `Q x`: `x` is **in the rake**. Print its front and back neighbours, with `0` for "none".
- The rake can become **empty**, if every coach is sent to the pit.

Before any logic, let's write the shape of what we will fill in:

```cpp
// prv[x], nxt[x]: the coaches in front of and behind x; 0 = engine, n + 1 = end marker
void detachCoach(int x);         // unlink x, push x on the pit stack
int putBack();                   // pop a coach (if any), link it between prv[x] and nxt[x]
pair<int, int> neighbours(int x);// {prv[x], nxt[x]}, with n + 1 shown as 0
// main: read n and q, set prv[i] = i - 1 and nxt[i] = i + 1, run the commands
```

### Questions about the input

- Can `D` name a coach that is already in the pit? **No.** `D x` and `Q x` always name a coach in the rake.
- Can `R` come with an empty pit? **Yes.** Then nothing happens.
- Can every coach be sent to the pit? **Yes.** Then the rake is empty, and no `Q` comes until a coach is back.
- How many coaches and commands? **Up to 200000** coaches and **up to 60000** commands.
- Does the order of the coach numbers mean anything after a while? **No.** After the first `D`, the numbers in the rake are no longer `1, 2, 3, …` in a row.

### Questions about the output

- What does a line hold? **Two numbers**: the coach in front, then the coach behind.
- What is "none"? **`0`**, for the engine in front or for no coach behind.
- How many lines? **One per `Q`**, in order.

> **Note:** The rake never needs to be printed in full. We only ever need the two neighbours of one coach. That is a hint that we should not keep the rake as an array of positions at all.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 5: D 2, D 4, Q 3, R, Q 5, D 1, Q 3, R, R, Q 2, Q 1   ->  1 5 / 4 0 / 0 4 / 1 3 / 0 2
```

**Why this example?** It is the first sample. Two coaches are out at the same time, and they come back in the reverse order: 1 first, then 2. Coach 1 comes back at the very front, behind the engine; coach 2 comes back between 1 and 3. A `Q` at the front and a `Q` at the end check the `0` for "none".

```text
n = 3: R, D 1, D 3, Q 2, D 2, R, Q 2, R, Q 2, R, Q 3, R   ->  0 0 / 0 0 / 0 3 / 2 0
```

**Why this example?** It is the second sample. The first `R` finds an empty pit. Coach 2 is alone in the rake (`0 0`), then every coach is out and the rake is empty. Coach 2 comes back into the empty rake, between the engine and the end. The last `R` finds an empty pit again.

```text
n = 4: D 2, D 3, R, Q 4, R, Q 2   ->  3 0 / 1 3
```

**Why this example?** Coach 2 leaves from between 1 and 3, and then coach 3 leaves from between 1 and 4. Coach 3 comes back first, between 1 and 4. Only now are 1 and 3 next to each other again, and coach 2 can come back between them. If the pit gave back coach 2 first, its old neighbours 1 and 3 would not be next to each other, since 3 is still out.

Some observations:

- Each `D` and `R` changes only a few links: the coach itself and its two neighbours.
- A coach's own `prv` and `nxt` are not touched while it is in the pit. They still name the coaches it was between.
- The pit is a stack. When coach `x` is on top, every coach sent after `x` has already come back.
- So when `x` is on top, the rake is the same as right after `x` left. Its old neighbours are next to each other again, and linking `x` between them is exactly "its old place".

### Brute force

The direct idea: keep the rake as a plain list of coach numbers, in order from the engine.

- `D x`: find `x` in the list, remove it, and push `(x, i)` on the pit, where `i` is the index it had.
- `R`: pop `(x, i)` and insert `x` at index `i`.
- `Q x`: find `x` and look at the cells before and after it.

```python
i = rake.index(x)
rake.pop(i)
pit.append((x, i))
...
x, i = pit.pop()
rake.insert(i, x)
```

Is the stored index `i` still right when `x` comes back? Yes, for the same reason as above: the rake is exactly as it was after `x` left. So this is correct, and it is our judge for testing.

But every command costs `O(n)`. `rake.index(x)` scans the list, and `pop(i)` and `insert(i, x)` shift every coach behind position `i`. With 200000 coaches and 60000 commands, that is up to about `10^10` steps. In C++, `std::find`, `erase` and `insert` on a `vector` do the same work, a bit faster per step, and still take several seconds on our anti tests.

### Optimal

Let's keep the rake as a **doubly linked list in two arrays**:

- `prv[x]` = the coach just in front of `x`;
- `nxt[x]` = the coach just behind `x`.

We add two **sentinels**: coach `0` is the engine, always at the front, and coach `n + 1` is an end marker, always at the back. At the start, `prv[i] = i − 1` and `nxt[i] = i + 1` for every `i` from `0` to `n + 1`. With the sentinels, every real coach always has a coach on both sides, so no `if` is needed for the first or the last coach.

And we keep the pit as a **stack** `pit` of coach numbers.

**`D x`**: let `a = prv[x]` and `b = nxt[x]`. Link `a` and `b` to each other: `nxt[a] = b` and `prv[b] = a`. Push `x` on `pit`. We do **not** change `prv[x]` or `nxt[x]`: they still say `a` and `b`.

**`R`**: if `pit` is empty, do nothing. Else pop `x`, let `a = prv[x]` and `b = nxt[x]`, and link `x` back: `nxt[a] = x` and `prv[b] = x`.

**`Q x`**: the answer is `prv[x]` and `nxt[x]`, printing `0` instead of `n + 1`. The engine is already `0`.

```python
def detach_coach(x):
    a, b = prv[x], nxt[x]
    nxt[a] = b
    prv[b] = a
    pit.append(x)

def put_back():
    if not pit:
        return 0
    x = pit.pop()
    a, b = prv[x], nxt[x]
    nxt[a] = x
    prv[b] = x
    return x
```

Each function does a handful of array reads and writes: `O(1)`.

Why is `R` right? Let's prove the key claim: **when coach `x` is on top of the pit, the links of the rake are exactly what they were right after `x` was detached.** Look at the commands between that `D x` and now. Every `D y` in that stretch pushed `y` above `x` on the pit. Since `x` is on top now, every such `y` has been popped again by an `R`, inside the same stretch. So the stretch is a sequence of `D` and `R` commands that are **matched like brackets**: each `D y` with the `R` that undoes it, and the pairs nested properly. Now, an `R` that undoes `D y` puts back exactly the links that `D y` changed, as long as nothing in between changed them, and by the bracket nesting, everything in between was itself undone. So by induction on the nesting, each matched pair leaves the links as it found them, and the whole stretch leaves them as they were after `D x`. At that moment `nxt[a] = b` and `prv[b] = a`, so `a` and `b` are next to each other, and linking `x` between them restores the rake to how it was **before** `D x`.

`Q` commands never change links, so they do not matter for this argument. And an `R` on an empty pit changes nothing either.

> **Note:** The proof is the same shape as "matching brackets" from the stack chapter. A `D` opens, an `R` closes, and the stack makes sure they nest. When the closes always undo their opens, the state after a whole bracket is the state before it.

Now let's hand run the first sample, `n = 5`. The sentinels are `0` (engine) and `6` (end). We write the rake (by following `nxt` from `0`), the pit, and the links that changed:

```text
command  rake (from the engine)  pit      links changed                      output
start    1 2 3 4 5               []
D 2      1 3 4 5                 [2]      nxt[1] = 3, prv[3] = 1   (2 keeps 1, 3)
D 4      1 3 5                   [2, 4]   nxt[3] = 5, prv[5] = 3   (4 keeps 3, 5)
Q 3                                       prv[3] = 1, nxt[3] = 5            1 5
R        1 3 4 5                 [2]      pop 4: nxt[3] = 4, prv[5] = 4
Q 5                                       prv[5] = 4, nxt[5] = 6 -> 0       4 0
D 1      3 4 5                   [2, 1]   nxt[0] = 3, prv[3] = 0   (1 keeps 0, 3)
Q 3                                       prv[3] = 0, nxt[3] = 4            0 4
R        1 3 4 5                 [2]      pop 1: nxt[0] = 1, prv[3] = 1
R        1 2 3 4 5               []       pop 2: nxt[1] = 2, prv[3] = 2
Q 2                                       prv[2] = 1, nxt[2] = 3            1 3
Q 1                                       prv[1] = 0, nxt[1] = 2            0 2
```

Look at the row `D 1`. Coach 2 is in the pit at that moment, so the coach behind 1 is 3, and coach 1 keeps `prv[1] = 0` and `nxt[1] = 3`. Coach 2 still keeps `prv[2] = 1` and `nxt[2] = 3` from when it left, but right now 1 is out too, so those two are **not** next to each other. That is fine, because coach 2 is not on top of the pit. The first `R` pops coach 1 and links it between 0 and 3. Only now is coach 2 on top, and only now are 1 and 3 next to each other again. The second `R` links coach 2 between them, and the rake is whole. The stack order made each restore happen at the one moment it is safe.

And the second sample, `n = 3`, with sentinels `0` and `4`:

```text
command  rake      pit         note                                      output
R        1 2 3     []          empty pit: nothing happens
D 1      2 3       [1]         1 keeps 0, 2
D 3      2         [1, 3]      3 keeps 2, 4
Q 2                            prv[2] = 0, nxt[2] = 4 -> 0               0 0
D 2      (empty)   [1, 3, 2]   2 keeps 0, 4; now nxt[0] = 4
R        2         [1, 3]      pop 2: nxt[0] = 2, prv[4] = 2
Q 2                                                                      0 0
R        2 3       [1]         pop 3: nxt[2] = 3, prv[4] = 3
Q 2                                                                      0 3
R        1 2 3     []          pop 1: nxt[0] = 1, prv[2] = 1
Q 3                                                                      2 0
R        1 2 3     []          empty pit: nothing happens
```

When the rake is empty, the engine `0` and the end marker `4` point at each other. Coach 2 comes back between them, with no special case. That is what the sentinels buy us.

Two other plans come to mind, and both are worse.

The first is to store each coach's old **position** (an index) and use an array, which is the brute force. It is correct, but every command shifts or scans the array.

The second is to use a **balanced tree** or a skip list keyed by position. It can find and delete by position in `O(log n)`, but positions change with every `D` and `R`, so we would need an order-statistics tree. That is far more code than two arrays, and slower too. The stack order makes the simple neighbours trick work, so we don't need any of it.

> **Note:** The trick needs the stack order. If the yard could bring back any coach, say "the coach with the smallest number in the pit", then its old neighbours might be gone or far apart, and the two-line restore would break the rake.

Why arrays and not real nodes with pointers? Both work. With `struct Node { int prev, next; }` objects and pointers, a coach is found by its number through a separate array of pointers anyway, so we would keep an array **and** the nodes. Two plain `int` arrays indexed by the coach number do the same job with less code, no memory to free, and no null pointers: the sentinels `0` and `n + 1` stand where a null would be. In C++ this also avoids the lesson's trap of using a node after `delete`, because nothing is ever deleted. A detached coach simply stops being reachable from the engine, while its cells stay in the arrays, ready for its return.

Now the wrong turns. Each one is a mistake learners really make.

**Wrong turn 1: the pit as a queue.** Someone brings back the coach that went in **first**, maybe because "first come, first served" sounds fair. But the story says the pit line is a dead end. In the third example, coach 2 would come back while coach 3 is still out, and it would be linked between 1 and 3, which are not neighbours any more. The links get crossed, and later answers are wrong. **Lesson: "dead end", "only the last one in can come out" and "undo" all mean a stack. Do the order check.**

**Wrong turn 2: coupling the coach at the end.** Someone reads "it comes back" and simply attaches the coach behind the last coach. In the first sample, coach 4 comes back after 5, so `Q 5` prints `3 4` instead of `4 0`. **Lesson: "its old place" is part of the rule. The whole point is to remember the two neighbours.**

**Wrong turn 3: linking only one side.** On `R`, someone writes `nxt[a] = x` but forgets `prv[b] = x`. Walking from the engine looks right, but coach `b` still thinks `a` is in front of it. In the first sample, after coach 4 comes back, `Q 5` prints `3 0` instead of `4 0`. **Lesson: in a doubly linked list, every link has two ends. Unlink with two writes, and link back with two writes.**

**Wrong turn 4: `R` on an empty pit.** Someone pops without checking. In Python, `pit.pop()` on an empty list raises `IndexError`; in C++, `pit.back()` on an empty vector is undefined; in Java, `ArrayDeque.pop()` throws `NoSuchElementException`. The second sample starts with an `R` on an empty pit. **Lesson: the lesson's second rule, "check empty before you look", applies to every stack.**

**Wrong turn 5: an array that is shifted and searched.** This is the brute force, written in C++ with `find`, `erase` and `insert`. It is correct, and it passes every small test. On our anti tests, the rake has 200000 coaches, coaches near the front are detached and put back, and coaches near the back are asked about. Each command then scans or shifts almost the whole array, and the program takes about twice the time limit. **Lesson: "remove from the middle" and "the neighbours of a coach I hold" are list signals. An array pays `O(n)` for each of them.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Are there sentinels `0` and `n + 1`, with `prv[i] = i − 1` and `nxt[i] = i + 1` for all `i` from `0` to `n + 1`? Yes.
- Does `D x` unlink with **two** writes and leave `prv[x]`, `nxt[x]` as they are? Yes.
- Is the pit a **stack**? Yes.
- Does `R` check for an empty pit first? Yes.
- Does `R` link back with **two** writes? Yes.
- Does `Q` print `0` instead of `n + 1`? Yes. The engine is `0` already.
- In Java, is the pit an `int` array with a `top` index, not a `Stack<Integer>`? Yes: no boxing, and no slow synchronized calls.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step. Follow the pit stack and the two arrays: each `D` and `R` changes exactly two cells of `nxt` and `prv`, and the coach in the pit keeps its own two cells untouched.

[[visual:rake-pit-dry-run]]

### What is the time complexity?

Each command reads and writes a fixed number of array cells and pushes or pops the pit once at most. So every command is `O(1)`, and all `q` commands take `O(q)`, plus `O(n)` to set up the arrays. The time complexity is `O(n + q)`. The array brute force is `O(n · q)`.

### What is the space complexity?

Two arrays of `n + 2` cells and a pit of at most `n` coaches: `O(n)`.

### Interesting observations

- The two arrays are a linked list with **names instead of addresses**. Coach `x` is its own node, and `prv[x]`, `nxt[x]` are its pointers. This is the usual way to write linked lists in contest code: no `new`, no `delete`, and no null checks once there are sentinels.
- Unlinking `x` leaves `x`'s own pointers alone. That is not a bug, it is the whole trick. Many libraries "clean up" by setting them to null, which is good hygiene in general but would destroy the information we need here.
- The proof of `R` is about **nesting**. If the commands could undo coaches in any order, the trick would fail. The stack is what turns "restore the old place" from hard into two lines.
- A `D` followed at once by an `R` changes nothing, and so does any properly nested block of `D`s and `R`s. The rake is a function of the coaches still in the pit, not of the history. That is a good property to check in a random test: after all coaches are back, the rake must be `1, 2, …, n` again.
- `Q` is the only command that produces output, and it reads just two cells. Even printing the whole rake once at the end would only cost `O(n)` more, by following `nxt` from `0`.

### How to test it yourself

Use the brute force as a judge and compare on many small random cases: up to 8 coaches and 30 commands, with lots of `D` and `R`, so that the pit often holds several coaches and sometimes the whole rake. Make sure your generator only asks about coaches in the rake. After a run, bring every coach back with extra `R` commands and check that the rake is `1, 2, …, n`. For speed, build a test where the rake stays long and every `Q` asks about a coach near the end.

### Common mistakes

- Using a queue for the pit, or giving back any coach other than the top one.
- Coupling a returning coach at the end of the rake.
- Linking only one side on `R`, or unlinking only one side on `D`.
- Clearing `prv[x]` and `nxt[x]` on `D`, so `R` no longer knows where to go.
- No sentinels, so the first and the last coach need special code, and an empty rake breaks it.
- Printing `n + 1` instead of `0` for "no coach behind".
- Popping an empty pit.
- Keeping the rake as an array and shifting it.

### Edge cases our tests check

`R` with an empty pit; detaching the first coach and the last coach; detaching every coach until the rake is empty, and bringing them back one by one; a coach alone in the rake (`0 0`); nested detaches where the old neighbours of a coach are themselves in the pit; long runs of `D` followed by long runs of `R`; and 200000 coaches with 60000 commands, where coaches near the front come and go and coaches near the back are asked about.

### Interview follow-ups

- "Print the whole rake at the end." Follow `nxt` from `0` until `n + 1`: `O(n)`.
- "The pit line has two open ends." Then a coach can come out of either end, and the pit becomes a deque. But the restore trick only works for the most recent coach. Ask what "old place" means for a coach taken from the other end.
- "Also answer: how many coaches are in the rake?" Keep a counter: `D` subtracts 1, a real `R` adds 1.
- "`Q x k`: the coach `k` places behind `x`." Following `nxt` `k` times costs `O(k)`. For big `k` you need a different structure, such as a balanced tree over positions.
- "Coaches can also be added at the end, with new numbers." Linking a new coach in front of the end marker is two writes. But careful: an added coach is a change that is never undone. If a coach in the pit had the end marker as its old neighbour, its old neighbours are no longer side by side, and the restore trick breaks. Ask whether adds can happen while coaches are out.

**Reflection: when items leave from the middle and come back in reverse order, keep them in a doubly linked list and the absent ones on a stack. Unlinking leaves an item's own pointers alone, and the stack order guarantees that its old neighbours are side by side again when it returns, so each change and each restore is two writes.**
