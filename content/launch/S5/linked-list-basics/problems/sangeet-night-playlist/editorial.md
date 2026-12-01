## Problem

**A playlist is a singly linked list of songs with one current song. Handle `q` commands (`add x` after the current song, `del` the current song, `next`, `first`), each in `O(1)`. After every command print the current song (`0` if the playlist is empty), and at the end print the playlist or `EMPTY`.**

```text
Input          Output
4 9            2
7 2 9 4        2
next           5
add 5          9
next           4
del            7
next           2
del            9
del            2
next           2 9
first
```

The playlist starts as `7 2 9 4` with `7` current. Song `5` goes in after `2` and is soon removed again. Then `4` (the last song) and `7` (the first song) are removed, and `2 9` is left.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask about the corners before you write code. Here they are: "What happens after the last song?", "What if the first song is deleted?" and "What if the playlist becomes empty?" The statement answers all three, and each answer is a test case.

Let's break the statement into its **key parts**:

- The playlist is a **singly linked list**: a song knows the song after it, not the song before it.
- There is always one **current song**, unless the playlist is empty.
- `add x` puts a new song **right after** the current song. The current song does **not** move.
- `del` removes the current song. The **next** song becomes current, and after the last song comes the **first** song.
- `next` also wraps: from the last song it goes to the **first** song.
- Every command must be **`O(1)`**. This is the real challenge.

Before any logic, let's write the shape of what we will fill in:

```cpp
void addAfter(int x);      // link a new node after cur
void deleteCurrent();      // unlink cur, pick the new cur
void moveNext();           // cur moves one step (or back to the first song)
void goFirst();            // cur goes to the first song
```

We don't know every line yet. But we know the four commands touch one shared list and one shared "current" position. So the state lives outside the functions: the nodes, and a few pointers into them.

### Questions about the input

- Can the playlist start empty? **No.** `n ≥ 1`. But it can become empty after some `del` commands.
- Can two songs have the same number? **Yes.** So we can never find a song by its number; we work with **nodes**.
- Can `add` come when the playlist is empty? **Yes.** Then `x` becomes the only song and the current one.
- Can `del`, `next` or `first` come when the playlist is empty? **Yes.** They do nothing, and we print `0`.
- How big? **Up to `5 · 10^4` songs at the start and `5 · 10^4` commands**, so up to `10^5` nodes in total.

### Questions about the output

- What do we print after a command? **The song number** of the current song, not its node index.
- What if the playlist is empty? **`0`**, because real song numbers are at least `1`.
- What is on the last line? **All the songs**, from the first to the last, or **`EMPTY`**.

> **Note:** "Same song number twice" is a quiet trap. Code that searches for the current song by its number would find the wrong `3` in the second sample. Always hold the node itself.

### Choosing what to store

We need a list where we can insert after a node, remove a node, and step forward. The lesson's **array pool** fits well: node `k` has the song `val[k]` and the link `nxt[k]`, and `-1` means "no node". New nodes are appended at the end of the arrays. Up to `n + q` nodes are ever created, so the arrays never need more than `10^5 + 1` slots.

Node `0` will be special: a **dummy** in front of the first song. We will see why in a moment. With real nodes, the dummy is just one extra `Node` whose song does not matter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few small examples first. The current song is in brackets.

```text
[1] 2 3      add 9      ->  [1] 9 2 3
```

**Why this example?** It shows that `add` inserts **between** the current song and its old next song, and that the current song stays `1`. Two links change: the new node points to `2`, and `1` points to the new node.

```text
1 2 [3]      del        ->  [1] 2
```

**Why this example?** The last song is removed, so there is no "song after it". The rule says the first song becomes current. The link that changes is the one inside `2`, the song **before** `3`.

```text
[1] 2 3      del        ->  [2] 3
```

**Why this example?** Now the **first** song is removed. There is no song before it, so the link that changes is the list's own start. Code that only knows how to change "the song before" breaks here, unless the first song also has a node before it.

We will use the first sample for the hand run. It has an `add`, a `del` in the middle, a `del` of the last song, a `del` of the first song, and both kinds of `next`, so every rule shows up once.

Some observations:

- To remove a node from a singly linked list, we change the link of the node **before** it. The current node alone is not enough.
- So we need the node before the current song, and we need it **at once**, not after a search.
- `next` moves the current song by one node. If we also move "the node before" by one node at the same time, it stays correct for free.
- The first song is the only song with no node before it. A dummy node removes that special case.

### Brute force

The most direct idea uses a plain array and an index. `add` is `songs.insert(i + 1, x)`, `del` is `songs.pop(i)`, `next` is `i = (i + 1) % len(songs)`.

```python
if c == "add":
    songs.insert(i + 1, x)
elif c == "del":
    songs.pop(i)
    if not songs:
        i = -1
    elif i == len(songs):
        i = 0
```

It is correct, and it is our **checker** for small tests. But `insert` and `pop` in the middle of an array shift every element after the index. With `10^5` songs and `5 · 10^4` commands near the front, that is billions of moves. An array is good at "jump to index `i`", and bad at "squeeze something in here". A linked list is the opposite, and the commands here are all of the second kind.

There is also a half-way idea: use a linked list, but keep only the current node. `add`, `next` and `first` are then `O(1)`. But `del` needs the node before the current one, so it walks from the first song until it finds a node whose `nxt` is the current node:

```python
p = 0
while nxt[p] != cur:
    p = nxt[p]
nxt[p] = nxt[cur]
```

This is correct. But if the current song is `25000` songs down the list and `25000` deletes come one after another, each delete walks about `25000` steps: more than `6 · 10^8` steps in all. That is far too slow, and our `anti` test does exactly this.

### Optimal

The fix is to **never lose** the node before the current one. We keep two pointers all the time:

- `cur`: the node of the current song (`-1` if the playlist is empty);
- `prev`: the node just before `cur`, so `nxt[prev] == cur` is always true.

And we put a dummy node `0` in front of the first song, so `prev` always exists: when the first song is current, `prev` is the dummy. The first song is always `nxt[0]`.

```text
node:   0(dummy) -> 1(7) -> 2(2) -> 3(9) -> 4(4) -> -1
               prev ^       cur ^              (after one next)
```

Now each command is a few link changes. Let's draw `del` with boxes and arrows, deleting song `9` with `prev` on song `2`:

```text
before:   [2] -> [9] -> [4] -> -1        prev = node of 2, cur = node of 9
after:    [2] ---------> [4] -> -1       nxt[prev] = nxt[cur]; cur = nxt[prev]
```

One link changed, and the new current song is simply `nxt[prev]`. `prev` does not move: the song before the new current song is still song `2`. If the removed song was the last one, `nxt[prev]` is now `-1`. Then we go back to the start: `prev = 0` and `cur = nxt[0]`. If the list is now empty, `nxt[0]` is `-1` too, so `cur` becomes `-1` on its own.

Here are all four commands:

```python
def add_after(x):
    k = new_node(x)
    if cur == -1:            # empty playlist
        nxt[0] = k
        prev, cur = 0, k
        return
    nxt[k] = nxt[cur]        # first: the new node points to cur's old next
    nxt[cur] = k             # then: cur points to the new node

def delete_current():
    if cur == -1:
        return
    nxt[prev] = nxt[cur]
    if nxt[prev] == -1:
        prev = 0             # the last song was removed: back to the first
    cur = nxt[prev]

def move_next():
    if cur == -1:
        return
    if nxt[cur] == -1:
        prev = 0             # from the last song, back to the first
    else:
        prev = cur
    cur = nxt[prev]

def go_first():
    if cur == -1:
        return
    prev = 0
    cur = nxt[0]
```

Look at the order of the two lines in `add_after`. If we wrote `nxt[cur] = k` first, we would lose cur's old next node, and the rest of the playlist would be cut off. **Always link the new node to the rest first, then link the old node to the new one.**

Notice also that `add_after` changes neither `cur` nor `prev`: the new node goes after `cur`, so `nxt[prev] == cur` stays true. And `move_next` and `delete_current` end with the same line, `cur = nxt[prev]`. That is the rule `nxt[prev] == cur` written as code.

Let's run the first sample by hand. Nodes `1, 2, 3, 4` hold songs `7, 2, 9, 4`; the dummy is node `0`. At the start `prev = 0`, `cur = 1`.

```text
command  action                                   prev  cur  current  list
next     prev = 1, cur = nxt[1] = 2               1     2    2        7 2 9 4
add 5    node 5: nxt[5] = 3, nxt[2] = 5           1     2    2        7 2 5 9 4
next     prev = 2, cur = nxt[2] = 5               2     5    5        7 2 5 9 4
del      nxt[2] = nxt[5] = 3, cur = 3             2     3    9        7 2 9 4
next     prev = 3, cur = nxt[3] = 4               3     4    4        7 2 9 4
del      nxt[3] = -1, so prev = 0, cur = 1        0     1    7        7 2 9
del      nxt[0] = nxt[1] = 2, cur = 2             0     2    2        2 9
next     prev = 2, cur = nxt[2] = 3               2     3    9        2 9
first    prev = 0, cur = nxt[0] = 2               0     2    2        2 9
```

The printed column is `2 2 5 9 4 7 2 9 2`, and the last line is `2 9`. It matches.

Look at the row with the second `del`: removing song `7`, the first song, changed `nxt[0]`, the dummy's link. That is how the start of the list moves, with no special `if`. And the first `del` of a last song (song `4`) used the `nxt[prev] == -1` check to go back to the first song.

Now the second sample, where the playlist empties. Two nodes, both song `3`.

```text
command  prev  cur  printed   list
del      0     2    3         3
del      0     -1   0         (empty)
del      0     -1   0         (empty)
next     0     -1   0         (empty)
add 8    0     3    8         8
add 6    0     3    8         8 6
next     3     4    6         8 6
next     0     3    8         8 6
```

The second `del` sets `nxt[0] = -1`, then `prev = 0` and `cur = nxt[0] = -1`. The empty case needed no extra code in `delete_current`: the same two lines handle it.

> **Note:** The pair (`prev`, `cur`) with `nxt[prev] == cur` is a small **invariant**: a fact that is true before and after every command. Each function only has to keep it true. When you design list code, write the invariant down first; the code almost writes itself.

Why is this always right? Check that each command keeps `nxt[prev] == cur`. `add` changes only `nxt[cur]` and `nxt[k]`, not `nxt[prev]`, so it stays true. `del` sets `cur = nxt[prev]` as its last step, so it is true by construction. `next` and `first` do the same. When the list is empty, `cur = -1` and `nxt[0] = -1`, with `prev = 0`, and that matches too. So every command can trust `prev`, and none of them ever searches.

Now three wrong turns worth seeing.

**Wrong turn 1: keep only `cur`.** This is the half-way idea from the brute force section. Every answer is right, but each `del` walks from the start. On the `anti` test it times out. **Lesson: if an operation needs "the node before", keep that node as you move, instead of searching for it.**

**Wrong turn 2: no dummy.** Without a dummy, `prev` is `null` when the first song is current, and `del` needs an `if`:

```java
if (prev == null) {
    cur = cur.next;       // forgot: head = cur;
} else {
    prev.next = cur.next;
    cur = cur.next;
}
```

The first song is "removed", but `head` still points to it. The final playlist still prints it, and `first` jumps back to it. The second sample already fails. **Lesson: when the first node can change, either update `head` in every branch, or let a dummy hold the start so there is nothing to forget.**

**Wrong turn 3: move `cur` but not `prev`.**

```cpp
} else {
    cur = nxt[cur];     // prev stays behind
}
```

After two `next` commands from the first song, `prev` is still the dummy but `cur` is the third song. The next `del` runs `nxt[prev] = nxt[cur]`, which cuts out the first, second **and** third songs at once. **Lesson: two pointers that describe one position must move together, in the same command, every time.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is node `0` the dummy, with `nxt[0]` = the first song (or `-1`)? Yes.
- Is `nxt[prev] == cur` true after every command? Yes, each function ends by setting `cur = nxt[prev]` or leaves both alone.
- In `add`, is the new node linked to the rest **before** `cur` is linked to it? Yes.
- Does every function start with "if the playlist is empty"? Yes; only `add` does something then.
- Are the arrays big enough for `n + q + 1` nodes? Yes.
- Do we print the song `val[cur]`, not the node `cur`, and `0` when `cur == -1`? Yes.

[[code-tabs]]

The C++ code names the pointer `prevNode`, because `prev` is also the name of a `std` function, and with `using namespace std` the names can clash. Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one command, with `prev` and `cur` and the two arrays of the pool.

[[visual:playlist-dry-run]]

### What is the time complexity?

Every command does a fixed number of steps: one or two link changes and one or two assignments, with no loop. So each command is `O(1)`, and all `q` commands take `O(q)`. Building the list takes `O(n)`, and printing it at the end takes `O(n + q)`, because at most `n + q` songs can be in it. The time complexity is `O(n + q)` in all. The brute force array and the "walk to find prev" idea both cost `O(n + q)` per command in the worst case.

### What is the space complexity?

The pool holds every node ever created: at most `n + q + 1` nodes, with two numbers each. That is `O(n + q)` space. Removed nodes stay in the arrays, unused; nothing points to them any more.

### Interesting observations

- The dummy is never printed and never removed. `prev` can be the dummy; `cur` never is.
- `add` never changes `cur` or `prev`. Many adds in a row put the songs after `cur` in **reverse** order of the commands: `add 3`, `add 4`, `add 5` after song `1` gives `1 5 4 3`. One of our edge tests checks exactly this.
- The playlist never needs a tail pointer. "Wrap to the first song" uses `nxt[0]`, and "is this the last song?" is `nxt[cur] == -1`.
- With real nodes in C++, `del` should also `delete` the removed node (after reading its `next`), or memory leaks a little with each delete. In Java the garbage collector does that for you once nothing points to the node.
- The library lists from the lesson can do this too: `std::list` with an iterator for `cur` gives `O(1)` insert and erase. But a singly linked `std::forward_list` only has `insert_after` and `erase_after`, which is exactly why we needed `prev`.

### Common mistakes

- Searching for the node before `cur` on every `del`.
- Writing `nxt[cur] = k` before `nxt[k] = nxt[cur]`, which cuts off the rest of the playlist.
- Forgetting the wrap after deleting the last song, so `cur` becomes `-1` while songs are still left.
- Forgetting to move `prev` together with `cur` in `next`.
- No dummy, and `head` not updated when the first song is deleted.
- Printing the node index instead of the song number.
- Finding songs by their number, which breaks when numbers repeat.

### Testing against the brute force

The array-and-index brute force is a good partner for a stress test. Generate small playlists of 1 to 10 songs and 10 to 30 commands, with many `del` commands so the playlist empties and refills, and many `first` + `del` pairs so the first song is deleted often. Compare every line. The "no dummy" bug needs a deleted first song; the "stale `prev`" bug needs a `del` after a `next`; the "lost wrap" bug needs the last song deleted. Small random tests hit all three in almost every run.

### Edge cases our tests check

A one-song playlist that is deleted, `next` on a one-song playlist (it comes back to the same song), the first song deleted again and again, the last song deleted, `add` after the last song, every command on an empty playlist, adds in a row, repeated song numbers, `10^5` songs at the end, and a long run of deletes far from the start (the `anti` test against the walking idea).

### Interview follow-ups

- "Add a `prev` command, to go back one song." A singly linked list cannot step back in `O(1)`. You need a **doubly** linked list: each node keeps `prev` as well as `next`, and every insert and delete updates both links.
- "Make `del` remove the song by its number instead." Then you must find it first, which is `O(n)`, unless you keep a map from song number to node.
- "What if the commands also say `last`?" Keep a tail pointer, and update it whenever the last node is deleted or a node is added after it. The `prev` trick is then needed for the tail too.

**Reflection: in a singly linked list, keep the node before the one you work on, move both pointers together, and put a dummy in front so the first node is not special.**
