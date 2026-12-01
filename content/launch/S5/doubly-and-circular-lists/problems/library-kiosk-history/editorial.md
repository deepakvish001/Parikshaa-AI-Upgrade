## Problem

**The library kiosk keeps a history of pages, starting at `home`. Run `q` commands (`visit x`, `back k`, `forward k`) and print the page on the screen after each one. Keep the history as a doubly linked list.**

```text
Input            Output
8                menu
visit menu       results
visit results    exams
visit exams      menu
back 2           results
forward 1        notices
visit notices    notices
forward 3        home
back 9
```

Three visits build `home, menu, results, exams`. `back 2` shows menu, `forward 1` shows results. Visiting notices throws exams away, so `forward 3` has nowhere to go. `back 9` has only 3 pages behind it, so it stops at home.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here three questions decide everything: "what happens to the pages ahead when I visit?", "what if `k` is too big?" and "are two visits of the same name the same entry?"

Let's break the statement into its **key parts**:

- The history is a **row of pages**, and one of them is the **current page**.
- `visit x` puts a new page **right after** the current one and moves there.
- A visit **throws away** every page that was ahead.
- `back k` and `forward k` move along the row, but **never past the ends**.
- After **every** command we print one line: the current page.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
string visitPage(const string& page);   // returns the page now shown
string goBack(long long k);             // returns the page now shown
string goForward(long long k);          // returns the page now shown
```

All three work on one shared pointer, `cur`, the node of the page on the screen. Each one changes `cur` and returns its page name.

### Questions about the input

- Can `back` come before any visit? **Yes**, and then nothing is behind: we stay on `home`.
- Can `k` be bigger than the pages on that side? **Yes.** We go as far as we can.
- Can a name repeat? **Yes.** Each visit is a **new** entry, even with the same name.
- How many commands? **Up to 5 · 10^4.**
- How big can `k` be? **Up to 10^6**, but the **sum** of all `k` is at most `10^6`.

### Questions about the history

- Does a visit at the end of the history throw anything away? **No.** Nothing is ahead, so nothing is lost.
- Does `back` or `forward` ever change the history itself? **No.** Only `visit` changes it.
- Can the page `home` ever be thrown away? **No.** A visit only throws away pages **ahead** of the current page, and `home` is never ahead of anything.

That answer about `home` is worth one more sentence: the first page of the history stays the first page forever. Every visit adds at the current position and cuts the right side, never the left side.

### Questions about the output

- How many lines do we print? **Exactly `q`**, one per command.
- Do we print the page before or after the command? **After.**
- Is there ever an empty answer? **No.** There is always a current page, at least `home`.
- What do we print when a move takes 0 steps? **The same page again.**

> **Note:** The bound on the **sum** of `k` matters. It tells us we may walk one page per step. Without it, `back 1000000000` a thousand times would need a smarter idea, like an array with an index.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write the history as boxes and mark the current page with brackets.

```text
start            [home]
visit a          home  [a]
visit b          home  a  [b]
back 1           home [a]  b
visit c          home  a  [c]          (b is gone)
forward 1        home  a  [c]          (nothing ahead)
```

**Why this example?** It is the heart of the problem. After `back 1`, the page `b` is ahead of `a`. The visit of `c` goes right after `a`, and `b` disappears. A later `forward` cannot reach `b` any more.

```text
start            [home]
back 3           [home]
forward 2        [home]
```

**Why this example?** Both moves have no room at all. The answer is the same page, printed again. It shows that "as far as possible" can mean 0 steps.

```text
visit lab        home  [lab]
visit lab        home  lab  [lab]
back 1           home  [lab]  lab
```

**Why this example?** Two entries have the same name. The printed text looks the same before and after `back 1`, but the kiosk has moved. If we stored pages by name (say, in a set), we would merge them and get later moves wrong.

We will use the first sample for the hand run: it has visits, both moves, a cut-off forward part, and a move that is too long.

Some observations:

- The history is always **one straight chain** from the first page to the last page.
- `back` and `forward` only move `cur`; they never add or remove nodes.
- `visit` only touches `cur` and the new node. The cut-off pages need no work: we simply stop pointing at them.
- A page can be reached only by walking from `cur`, one link at a time.

### Brute force

The most direct idea is a plain list of names and an index `idx` of the current page:

```python
pages = ["home"]
idx = 0
# visit x:
del pages[idx + 1:]
pages.append(x)
idx = len(pages) - 1
# back k:
idx = max(0, idx - k)
# forward k:
idx = min(len(pages) - 1, idx + k)
```

This is correct, and it is short. In fact, with an array the moves do not even need a walk: `max` and `min` clamp the index at once. So why a linked list? Because this chapter is about **seeing** the history as nodes with two arrows, and the same picture later gives us an LRU cache and a text editor cursor, where an array is not enough. Keep the array idea in mind; we come back to it in the follow-ups.

### Optimal

Each page is a node with three fields: the name, `prev` (the page behind) and `next` (the page ahead). One pointer `cur` marks the page on the screen.

- **visit x:** make a node `node` with the name `x`. Link it after `cur`: `node.prev = cur`, `cur.next = node`. Leave `node.next` empty. Move: `cur = node`.
- **back k:** repeat up to `k` times: if `cur.prev` exists, `cur = cur.prev`; else stop.
- **forward k:** the same with `next`.

Why is the forward part gone after a visit? The old `cur.next` was the first page ahead. We overwrite `cur.next` with the new node. Now no arrow from the kept part points at the old pages, and no walk can reach them. They are still in memory (or in the array pool), but they are **unreachable**, which is all we need.

> **Note:** We do not set `prev` of the old next page to anything. It still points back at `cur`, but nobody can reach that old page, so its arrows never matter again. Cutting one arrow, `cur.next`, is enough.

Here is the walk for `back k` in Python, with the array pool (`prv[node]` is the node behind, `-1` means none):

```python
steps = 0
while steps < k and prv[cur] != -1:
    cur = prv[cur]
    steps += 1
```

The loop has **two** reasons to stop: it made `k` steps, or there is no page behind. Both are normal endings, and in both cases the current page is the answer.

Let's run the first sample by hand. Node numbers are the pool indexes; node 0 is `home`.

```text
command          what happens                         chain (current in [ ])         print
visit menu       node 1 after node 0                  home [menu]                    menu
visit results    node 2 after node 1                  home menu [results]            results
visit exams      node 3 after node 2                  home menu results [exams]      exams
back 2           2 steps: 3 -> 2 -> 1                 home [menu] results exams      menu
forward 1        1 step: 1 -> 2                       home menu [results] exams      results
visit notices    node 4 after node 2; nxt[2] = 4      home menu results [notices]    notices
forward 3        nxt[4] = -1: 0 steps                 home menu results [notices]    notices
back 9           3 steps: 4 -> 2 -> 1 -> 0, then stop [home] menu results notices    home
```

Look at the row for `visit notices`. Before it, `nxt[2]` was 3 (exams). After it, `nxt[2]` is 4. Node 3 still exists in the pool, and `prv[3]` is still 2, but no walk from the kept chain ever reaches node 3 again.

The output is `menu, results, exams, menu, results, notices, notices, home`, the same as expected.

Let's also run the second sample, because it tests the ends and the repeated names:

```text
command      what happens                          chain (current in [ ])     print
back 1       prv[0] = -1: 0 steps                  [home]                     home
visit lab    node 1 after node 0                   home [lab]                 lab
visit lab    node 2 after node 1                   home lab [lab]             lab
back 1       1 step: 2 -> 1                        home [lab] lab             lab
forward 5    1 step: 1 -> 2, then nxt[2] = -1      home lab [lab]             lab
back 2       2 steps: 2 -> 1 -> 0                  [home] lab lab             home
forward 1    1 step: 0 -> 1                        home [lab] lab             lab
```

Four lines in a row print `lab`, but the pointer is on node 1, 2, 1 and 2. The printed text alone does not show where we are; the node does. This is why a test with repeated names is a good test: a solution that mixes up the two `lab` entries still prints `lab` for a while, and only goes wrong at `back 2` or `forward 1`.

### Why the cut is enough

It is worth checking the claim "overwriting `cur.next` removes the whole forward part" carefully, because it sounds too cheap.

Every walk in this program starts at `cur` and follows `prev` or `next` links. Which nodes can it reach? Going back, it follows `prev` links. Every `prev` link of a kept node points at a kept node, because a kept node's `prev` was set when it was visited, and at that moment its behind-page was the current page, which is kept. Going forward from `cur`, the walk follows `next` links. After the cut, `cur.next` is the new node, and the new node's `next` is empty. So the forward walk sees only the new node.

What about a later move back and then forward again? Going back from the new node visits the kept nodes. Each kept node's `next` points at the next kept node, except the old `cur`, whose `next` we just overwrote. So no forward walk ever crosses into the old pages. The old pages are like a branch of a tree that nobody climbs any more.

> **Note:** The old forward pages still point **back** at the kept chain. That is harmless: arrows going **out** of an unreachable node do not matter, only arrows coming **in**. This is a good habit to check whenever you cut a list.

A wrong turn worth seeing: "a visit is an insert, so let's insert the new node between `cur` and `cur.next`".

```python
node = new_node(x)
after = nxt[cur]
prv[node] = cur
nxt[node] = after        # keeps the old forward pages!
if after != -1:
    prv[after] = node
nxt[cur] = node
cur = node
```

This is a perfect O(1) insert, and it is wrong here. On the first sample it keeps exams after notices, so `forward 3` moves to exams instead of staying. **Lesson: a visit is "insert and cut", not "insert". Read what the command does to the rest of the list, not only where the new node goes.**

A second wrong turn: "if fewer than `k` pages are behind, the move is impossible, so stay". The statement says the opposite: go as far as possible. On the first sample, `back 9` must reach `home`, not stay on `notices`.

A third wrong turn is the crash. A learner writes each move as a plain `for` loop (here the back move; the forward one is the same with `next`):

```java
for (long s = 0; s < k; s++) cur = cur.prev;
```

On the first sample, `forward 3` right after the visit of notices runs `cur = cur.next` on the last page, and `cur` becomes `null`. The next step reads `null.next` and the program throws `NullPointerException`. With an array pool the same bug reads index `-1`. **Lesson: every walk on a list needs a stopping rule that looks at the link before it follows it.**

### Do we need sentinels?

The lesson used two sentinel nodes, `head` and `tail`, so that insert and delete never meet a `null`. Here the first node, `home`, is never deleted, and we never insert before it. The last node changes, but a visit always sets the new node's `next` to "none", so there is no special case to remove. The only places where "none" matters are the two loops, and there we **want** to see it: "none" is exactly the signal to stop. So a plain doubly list is the simpler choice. If a follow-up asked us to delete pages from the history, sentinels would pay off again.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a visit overwrite `cur.next` (cutting the forward part)? Yes.
- Does the new node have **no** next? Yes, `-1` / `null`.
- Do the loops stop at **both** conditions, `k` steps or no link? Yes.
- Is `k` stored in a 64-bit type? It is at most `10^6`, so `int` is fine, but `long long` costs nothing.
- Do we print after **every** command, even a move of 0 steps? Yes.
- Are the names compared as strings, never used as keys? Yes: we never look a page up by its name.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each visit links a node after `cur`, and each move counts how many of its `k` steps it could really take.

[[visual:kiosk-dry-run]]

### What is the time complexity?

A visit is O(1): one new node and three link updates. A move of `k` steps costs at most `k` link walks, and the sum of all `k` is at most `10^6`. The time complexity is `O(q + K)`, where `K` is the sum of all `k`, so at most about `5 · 10^4 + 10^6` simple steps.

How does this compare with the array brute force? Both are fast enough here. The array version's `del pages[idx + 1:]` costs as much as the number of pages it removes, but each page is removed at most once, so over all commands it is also `O(q)`. The difference is in the moves: the array clamps the index in O(1), while the list walks. The bound on the sum of `k` is exactly what makes the walk safe.

### What is the space complexity?

One node per visit plus the `home` node: at most `q + 1` nodes, so `O(q)`. Cut-off nodes stay in the pool; with at most `5 · 10^4 + 1` nodes that is no problem.

### Interesting observations

- The cut-off pages are never freed in our pool. A long-running program with `new` nodes would `delete` them; for one run of this program it does not matter.
- The first node, `home`, can never be cut off: cuts happen only to the right of `cur`.
- The history is a doubly list without sentinels. That is fine here because we never delete in the middle; we only add after `cur` and cut to the right.

### Common mistakes

- Keeping the forward part on a visit (a normal insert instead of insert and cut).
- Refusing to move when `k` is too big, instead of moving as far as possible.
- Walking `k` steps without checking for the end: the pointer becomes `null` and the next step crashes.
- Storing pages in a set or map by name: two visits of `lab` are two entries.
- Starting the history empty instead of with `home`: the very first `back 1` would have no page to show.
- Printing only after moves, or only after visits.

### Edge cases our tests check

`back` and `forward` at the very start, `k = 10^6`, a page named `home` visited again, a visit right after going back to the first page, `k` one more than the pages on that side, many repeated names, and `5 · 10^4` commands with the largest output.

### Interview follow-ups

- "Make `back k` O(1) even when the sum of `k` is huge." Store the history in an array with an index `idx` and a `last` index. A visit sets `pages[idx + 1] = x` and `last = idx + 1`; back is `idx = max(0, idx - k)`; forward is `idx = min(last, idx + k)`. Every command is O(1).
- "Show the whole history with the current page marked." Walk from the first node to the end once: O(length).
- "Limit the history to the last 100 pages." When the chain gets longer than 100, drop the first node: with `prev` and `next`, that is O(1) too.
- "Two kiosks share nothing, but a teacher wants to copy one history into another." Walk the chain and build new nodes; the cut-off pages are not copied, because they are not reachable.
- "Count how many pages are ahead without walking." Keep a counter `ahead`: a visit sets it to 0, back adds the steps taken, forward subtracts them. The same idea gives the steps behind.

**Reflection: a doubly list lets you step both ways from the node you hold, and a single overwritten arrow can cut off a whole part of the list; always ask what a command does to the nodes around the one it adds.**
