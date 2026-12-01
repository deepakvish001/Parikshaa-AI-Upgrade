## Problem

**The text starts empty, with the cursor at its start. Run `n` commands (`I c` types a letter left of the cursor, `B` deletes the letter left of the cursor, `L` and `R` move the cursor) and print the final text, or `EMPTY`. Keep the text as a doubly linked list.**

```text
Input      Output
10         notice
I n
I o
I t
I x
B
I c
I e
L
L
I i
```

The typist types `notx`, and `B` removes the `x`. Then `c` and `e` give `notce`. Two `L` moves put the cursor between `t` and `c`, and `I i` fills the gap: `notice`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is: "where exactly is the cursor, and which letter does each command touch?"

Let's break the statement into its **key parts**:

- The cursor is a **gap** between letters, not a letter.
- `I c` puts the letter **left** of the cursor; the cursor stays right after it.
- `B` deletes the letter **left** of the cursor.
- `L` and `R` move the cursor by one letter and **stop at the ends**.
- We print the text **once**, at the end. An empty text prints `EMPTY`.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void insertChar(char c);   // type c at the cursor
void backspace();          // delete the letter left of the cursor
void moveLeft();
void moveRight();
```

All four work on one shared pointer, `cur`, and the list around it.

### Questions about the input

- Can `B` come when the text is empty? **Yes**, and nothing happens.
- Can `L` come at the start or `R` at the end? **Yes**, and nothing happens.
- Are the letters only lowercase? **Yes.**
- How many commands? **Up to 2 · 10^5.**
- Can the text become empty again after typing? **Yes**, then we print `EMPTY`.

### Questions about the cursor

- After `I c`, is the cursor before or after `c`? **After.** Typing `a`, `b`, `c` gives `abc`, not `cba`.
- After `B`, where is the cursor? **Where the deleted letter was**: between its two old neighbours.
- Does `L` change the text? **No.** Only `I` and `B` change it.

### Questions about the output

- How many lines do we print? **One**, after all the commands.
- Do we print the cursor? **No**, only the letters.
- What if every letter was deleted? **We print `EMPTY`**, not an empty line.

> **Note:** The most useful decision in this problem is **what `cur` points at**. Pointing at "the letter right of the cursor" or "the letter left of the cursor" both work, but you must pick one and keep it. We pick **left**, because both `I` and `B` act on the left side.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write the cursor as `|`.

```text
I a      a|
I b      ab|
L        a|b
I x      ax|b
B        a|b
```

**Why this example?** It shows an insert in the **middle**: `x` goes between `a` and `b`, and the cursor stays right after `x`. Then `B` removes exactly that `x`. Insert and backspace undo each other.

```text
I a      a|
L        |a
L        |a
B        |a
```

**Why this example?** The cursor is at the start. A second `L` and a `B` do nothing. Any solution without a check here crashes or deletes something that is not there.

```text
I a      a|
L        |a
I b      b|a
L        |ba
I c      c|ba
```

**Why this example?** Every letter is typed at the very start, so the text comes out as `cba`. With an array, every one of these inserts shifts the whole text; with a list, each is one link change.

We will use the first sample for the hand run: it has plain typing, a backspace at the end, moves to the left, and an insert in the middle.

Some observations:

- Each command touches only the letters **next to the cursor**. Nothing far away changes.
- So the work per command should not depend on the length of the text.
- In an array, inserting in the middle shifts every letter on the right. In a linked list, it changes four links.
- A doubly list is needed for `B` and `L`: from `cur` we must reach the letter **before** it in O(1).

### Brute force

The most direct idea is an array of letters and the cursor as an index `c` (the number of letters left of the cursor):

```python
text.insert(c, letter); c += 1        # I letter
if c > 0: text.pop(c - 1); c -= 1     # B
if c > 0: c -= 1                      # L
if c < len(text): c += 1              # R
```

It is correct. But `insert` and `pop` in the middle shift every letter to the right of `c`. If the typist works at the start of a long text, each command moves up to `2 · 10^5` letters, and `2 · 10^5` commands can move about `2 · 10^10` letters in total. That is far too slow.

### Optimal

We keep the letters in a **doubly linked list** with two **sentinels**: `HEAD` before the first letter and `TAIL` after the last. An empty text is just `HEAD <-> TAIL`. The pointer `cur` is the node just **left** of the cursor; when the cursor is at the start, `cur = HEAD`.

- **`I c`:** make a node `node` with the letter `c`. Let `after = cur.next`. Link `cur <-> node <-> after` with four updates. Move: `cur = node`.
- **`B`:** if `cur == HEAD`, do nothing. Else let `before = cur.prev` and `after = cur.next`, link `before <-> after`, and move `cur = before`.
- **`L`:** if `cur != HEAD`, then `cur = cur.prev`.
- **`R`:** if `cur.next != TAIL`, then `cur = cur.next`.

At the end, walk from `HEAD.next` to `TAIL` and print the letters.

Why do the sentinels help? Without them, the first letter has no `prev` and the last has no `next`, and inserting at the start must change a `head` variable. With them, every real node has two real neighbours, and the four link updates of an insert are always the same four lines. The **only** checks left are the two "is there anything there?" questions of `B`, `L` and `R`.

Here is the insert in Python with the array pool (`prv[k]` and `nxt[k]` are the links of node `k`):

```python
node = len(ch)
ch.append(c)
after = nxt[cur]
prv.append(cur)
nxt.append(after)
nxt[cur] = node
prv[after] = node
cur = node
```

The order matters a little: we read `after = nxt[cur]` **before** we overwrite `nxt[cur]`. If we wrote `nxt[cur] = node` first, we would lose the way to the old next node.

Let's run the first sample by hand. Node 0 is `HEAD`, node 1 is `TAIL`, and the letters get nodes 2, 3, 4 and so on.

```text
command  action                                   text after   cur (letter)
I n      node 2 between HEAD and TAIL             n|           2 (n)
I o      node 3 between 2 and TAIL                no|          3 (o)
I t      node 4 between 3 and TAIL                not|         4 (t)
I x      node 5 between 4 and TAIL                notx|        5 (x)
B        unlink 5: link 4 <-> TAIL                not|         4 (t)
I c      node 6 between 4 and TAIL                notc|        6 (c)
I e      node 7 between 6 and TAIL                notce|       7 (e)
L        cur = prv[7] = 6                         notc|e       6 (c)
L        cur = prv[6] = 4                         not|ce       4 (t)
I i      node 8 between 4 and 6                   noti|ce      8 (i)
```

The last walk goes `HEAD → 2 → 3 → 4 → 8 → 6 → 7 → TAIL` and prints `notice`. Node 5, the `x`, is still in the pool, but no link points at it.

Let's check the second sample too, because it ends empty:

```text
command  action                                   text after   cur
I a      node 2 between HEAD and TAIL             a|           2
I b      node 3 between 2 and TAIL                ab|          3
L        cur = prv[3] = 2                         a|b          2
B        unlink 2: link HEAD <-> 3                |b           HEAD
R        nxt[HEAD] = 3 is not TAIL: cur = 3       b|           3
B        unlink 3: link HEAD <-> TAIL             |            HEAD
```

The walk from `HEAD.next` meets `TAIL` at once, so there are no letters and we print `EMPTY`.

### The rule that must stay true

After every command, two facts must hold, and it is worth checking them in your head while you write each function:

1. **The links agree.** For every node `a` in the list, `a.next.prev` is `a` again. An insert changes four links and keeps this; an unlink changes two links and keeps it for the nodes still in the list.
2. **`cur` is in the list.** `cur` is `HEAD` or a node you can reach from `HEAD` by `next` links. An insert moves `cur` to the new node, which is in the list. A backspace moves `cur` to `before`, which stays in the list. The moves only step along links.

If you ever break fact 1, a later `B` or `L` follows a stale `prev` and the text gets mixed up in a way that is very hard to debug. If you break fact 2, `cur` points at a deleted node, and the next insert links a letter into a part of the list that nobody prints. A quick self-test on small cases: after each command, walk the list forward and backward and compare.

A wrong turn worth seeing: "an insert puts the new node after `cur`, and we're done".

```python
nxt[cur] = node
prv[after] = node
# forgot: cur = node
```

The links are perfect, but `cur` stays where it was. The next letter goes in **between** `cur` and the letter we just typed, so typing `n, o, t` gives `ton`. **Lesson: every command has two parts, the change to the list and the new place of the cursor; check both.**

Another wrong turn is reading `B` as the Delete key: removing `cur.next` instead of `cur`. At the end of the text `cur.next` is `TAIL`, so a careful version deletes nothing, and in the middle it deletes the wrong letter. On the first sample, `B` after `notx` would leave the `x` in place.

The third wrong turn is a crash. Without sentinels, the start of the text is `cur == null`, and a `B` there that reads `cur.prev` throws `NullPointerException`. The sentinel version cannot crash this way: `cur` is never null, and the check `cur == HEAD` is the whole story.

### Which side should `cur` point at?

We said both choices work. Let's see why "left" is the easier one by trying "right" for a moment. If `cur` were the node **right** of the cursor (with `TAIL` meaning "at the end"), then:

- `I c` would link the new node **before** `cur`, and `cur` would not move.
- `B` would delete `cur.prev`, if it is not `HEAD`; `cur` would not move.
- `L` would step `cur = cur.prev` if `cur.prev` is not `HEAD`.
- `R` would step `cur = cur.next` if `cur` is not `TAIL`.

That also works, and it is the same amount of code. The "left" choice wins on one small point: both commands that change the text, `I` and `B`, act on the node at `cur` or right after it, and `cur` is exactly the node that `B` deletes. With the "right" choice, `B` deletes a node that is **not** `cur`, which is one more thing to keep in your head. When two designs are equal, pick the one where the pointer sits on the node you change most.

### Why not a singly list?

A singly list has only `next`. Insert after `cur` would still be O(1). But `B` must link the letter **before** `cur` to the letter after it, and `L` must move to the letter before `cur`. Finding "the node before" in a singly list means walking from the head: O(length) per command, the same trap as the array. The second arrow, `prev`, is exactly what turns `B` and `L` into O(1). This is the main lesson of the chapter in its smallest form: **if a command needs the neighbour on the left, give every node a left arrow.**

### How slow is the array, really?

Let's put numbers on the brute force. Suppose the typist presses `I` and then `L`, again and again, `10^5` times each. Every letter goes in at the very start, so the `i`-th insert shifts `i - 1` letters. The total is about `10^5 · 10^5 / 2 = 5 · 10^9` shifts. Even in C++, with fast memory moves, that is several seconds; in Python it is minutes. The linked list does the same `2 · 10^5` commands in about `2 · 10^5` small steps. Our anti tests use exactly this pattern.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `cur` always point at the node **left** of the cursor, with `HEAD` meaning "at the start"? Yes.
- Does the insert read `after = cur.next` before changing `cur.next`? Yes.
- Does the insert end with `cur = node`? Yes.
- Does `B` delete `cur` (not `cur.next`) and move `cur` to `before`? Yes.
- Do `B` and `L` check `cur != HEAD`, and does `R` check `cur.next != TAIL`? Yes.
- Does the final walk skip both sentinels and print `EMPTY` for no letters? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each insert links a node right after `cur`, the backspace unlinks one, and the moves only change which node `cur` points at.

[[visual:typist-dry-run]]

### What is the time complexity?

Each command does a constant number of link reads and writes: O(1). The final walk visits each remaining letter once. The time complexity is `O(n)` for `n` commands, at most about `2 · 10^5` steps, compared with up to about `2 · 10^10` letter moves for the array version.

### What is the space complexity?

One node per `I` command plus the two sentinels: at most `n + 2` nodes, so `O(n)`. Deleted nodes stay in the pool; with at most `2 · 10^5` of them that is fine.

### Interesting observations

- The cursor is not a node; it is a **gap**. Naming the node on one side of the gap (`cur`) is what turns the gap into something we can store.
- Sentinels turn four special cases (insert at start, insert at end, delete the first, delete the last) into zero. The only checks left are about the cursor, not the list.
- Undo is cheap here: an insert and a backspace right after it leave the links exactly as they were.
- This is how real editors store text in miniature. Large editors use smarter structures (gap buffers, ropes), but the idea "change only what is next to the cursor" is the same.

### Common mistakes

- Forgetting `cur = node` after an insert: the letters come out reversed.
- Deleting the letter right of the cursor on `B`.
- No check for the cursor at the start: `B` or `L` crashes or unlinks a sentinel.
- Overwriting `cur.next` before saving it during an insert: the rest of the text is lost.
- Printing nothing (an empty line) instead of `EMPTY`.
- Using a string or array with insert in the middle: correct, but too slow for typing at the start of a long text.
- Reading `I c` as one word: the command and the letter are two words, so read the letter only after you see `I`.

### Edge cases our tests check

`B`, `L` and `R` on an empty text, more backspaces than letters, every letter typed at the start (the text comes out reversed), backspace at the start after moving left, inserts before the first letter, many `R` at the end, repeated letters, and `2 · 10^5` commands with the longest output.

### Interview follow-ups

- "Add a command that prints the text at any moment." Walking the list is O(length). If such prints are frequent, keep a counter of letters to at least know the length in O(1).
- "Add `D`, delete right of the cursor." If `cur.next != TAIL`, unlink `cur.next`; `cur` does not move.
- "Add undo for the last command." Keep a stack of what each command did (the node it inserted or removed, and the old `cur`). Thanks to `prev` and `next`, re-linking a removed node is O(1) as long as its neighbours have not changed.
- "Move the cursor `k` letters at once, with `k` up to `10^9`." A list can only walk one letter at a time; you would need a different structure, such as two stacks (left part and right part) plus clamping, or a balanced tree for jumps.

- "Two typists edit the same notice with two cursors." Keep two pointers into the same list. The only danger is a backspace by one typist that deletes the node the other typist's `cur` points at; then the other cursor must move to `before` too.

**Reflection: a cursor is a gap, and a doubly list with sentinels lets you edit both sides of a gap in O(1); pick the node that represents the gap once, and every command becomes a few link changes and one pointer move.**
