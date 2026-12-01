## Problem

**A chain of `n` cards starts at card `h`; each card has a value, a `next` arrow and a `buddy` arrow. Make a deep copy as cards `n + 1` to `2n`, numbered in list order, with every arrow of the copy pointing into the copy. Then run `q` operations that read and change cards of both rosters, and print every answer.**

```text
Input          Output
4 3            8
12 7 30 18     12
4 0 1 2        5
2 3 0 1        8
8              99
bud 6          4
setval 1 99
val 6
setbud 2 4
bud 8
nxt 7
val 1
bud 2
```

The chain is `3 → 1 → 4 → 2`, so the copies are `5, 6, 7, 8` in that order. Card 1's buddy is card 2, so copy 6's buddy is copy 8. Later changes to cards 1 and 2 do not touch copies 6 and 8.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the key question is: "after the copy, can a change to one roster ever be seen in the other?" The answer is **never**, and that one word decides the whole design.

Let's break the statement into its **key parts**:

- The original roster is a **singly linked chain** from card `h`, plus a second arrow per card, the **buddy**, which can point **anywhere**: forward, backward, to itself, or nowhere.
- The copy has **new cards**, ids `n + 1` to `2n`, numbered by their **place in the chain**, not by the old ids.
- Every arrow of the copy, `next` and `buddy`, must point at a card **of the copy**.
- After the copy, operations read and change **single cards**. A change to card `x` changes only card `x`.
- We print one line for each `val`, `bud` and `nxt`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
void copyRoster(int n, int head, vector<int>& val, vector<int>& nxt, vector<int>& bud) {
    // fill cards n+1..2n: the k-th card of the chain becomes n + 1 + k
    // every arrow of a copy is translated into the copy
}
```

After this function, the operations are plain array reads and writes.

### Questions about the input

- Is every card in the chain? **Yes.** The chain from `h` visits all `n` cards once.
- Can a buddy be `0`? **Yes**: no buddy. The copy then also has no buddy.
- Can a card be its own buddy? **Yes.** Then its copy is its own buddy.
- Can a buddy point backwards in the chain? **Yes**, anywhere.
- How big? **Up to 2.5 · 10^4 cards and 2 · 10^4 operations.**

### Questions about the copy

- Which old card becomes card `n + 1`? **The head `h`**, the first card of the chain.
- What is the copy's `next` for the last card? **0**, the same as the original.
- If card `p`'s buddy is card `b`, what is the copy's buddy? **The copy of `b`**, never `b` itself.

### Questions about the operations

- Can an operation touch the original roster? **Yes**: `x` goes from `1` to `2n`.
- Can `setbud` link a copy card to an original card? **Yes**: `y` is any id from `0` to `2n`. That is an edit after the copy, and we just store it.
- Does `setval` on an original change its copy? **No.** Never.

### Questions about the output

- How many lines? **One per `val`, `bud` or `nxt`**, in order; `setval` and `setbud` print nothing.
- What do we print for "no buddy" or "no next"? **0.**
- Are the ids we print old or new? **Whatever the card holds now**: a copy's buddy is a copy id, unless a `setbud` changed it.

An everyday picture helps. A shallow copy is a second list of **names** that point at the same students: if a student changes tents, both lists show it. A deep copy is a second class of **new students**, one for each old one, who know each other the same way the old ones did: who stands after whom, who is whose buddy. Once the second class exists, it lives its own life.

Let's say the task once more in our own words: **"build a second roster of brand new cards that looks exactly like the first, then treat all `2n` cards as independent boxes."**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
chain: 1 -> 2 -> 3        buddy: 1->3, 2->1, 3->0
copies: 4 (of 1), 5 (of 2), 6 (of 3)
copy arrows: 4->5->6       buddy: 4->6, 5->4, 6->0
```

**Why this example?** It is the simplest shape: the chain is in index order, so the copy of card `i` is `n + i`. Every arrow just "adds 3". This is the case where a wrong idea looks right.

```text
chain: 3 -> 1 -> 2        buddy: 1->2, 2->3, 3->0
copies: 4 (of 3), 5 (of 1), 6 (of 2)
copy arrows: 4->5->6       buddy: 5->6, 6->4, 4->0
```

**Why this example?** Now the chain is **not** in index order. The copy of card 1 is 5, not 4. "Add `n`" is wrong; we need a real map from old card to copy.

```text
chain: 1 -> 2              buddy: 1->2, 2->1
after the copy:            setval 1 50; val 3 ?
deep copy:   val 3 is the old value of card 1
shallow:     val 3 is 50, because 3 and 1 are the same card
```

**Why this example?** It shows what "deep" means. A copy that shares cards with the original sees every later change. The operations after the copy exist to catch exactly that.

We will use the first sample for the hand run: its chain is out of index order, it has a card without a buddy, and it changes both rosters after the copy.

Some observations:

- The copy's `next` arrows are easy: in list order, copy `n + 1 + k` is followed by `n + 2 + k`, except the last.
- The copy's buddy arrows are the hard part. Card `p`'s buddy `b` can be **anywhere** in the chain, and we need **the copy of `b`**.
- "Where is the copy of `b`?" is a question about **one card's place in the chain**. If we know every card's place, every buddy is O(1).
- After the copy, the rosters are just `2n` independent cards in arrays.

### Brute force

The most direct idea: walk the chain, and for each card `p` with buddy `b`, find `b`'s place by walking from the head until we meet `b`:

```python
def place_of(target):
    p, k = head, 0
    while p != target:
        p = nxt[p]
        k += 1
    return k

bud[copy] = n + 1 + place_of(bud[p]) if bud[p] != 0 else 0
```

It is correct. But each `place_of` call can walk the whole chain. With `2.5 · 10^4` cards whose buddies are far away, that is about `n² / 2 ≈ 3 · 10^8` steps, far too slow in Python and slow everywhere.

### Optimal

The lesson's first method for copying a list with an extra arrow is a **map from old node to new node**, built in one pass and used in a second. Here the map is an array `new_id`, because the old cards are numbered `1..n`:

- **Pass 1:** walk the chain from `h`. The `k`-th card `p` (starting at `k = 0`) gets `new_id[p] = n + 1 + k`. Also keep `new_id[0] = 0`, so that "none" maps to "none".
- **Pass 2:** walk the chain again. For each card `p` with copy `c = new_id[p]`:
  - `val[c] = val[p]`
  - `nxt[c] = new_id[nxt[p]]`
  - `bud[c] = new_id[bud[p]]`

That is the whole copy. The translation `new_id[...]` is the answer to "where is the copy of this card?", in O(1).

Why two passes? In pass 2, the buddy of card `p` might be a card that comes **later** in the chain. If we tried to do everything in one pass, its copy would not have an id yet. Pass 1 gives every card its copy id before pass 2 needs any of them.

> **Note:** `new_id[0] = 0` is a small trick with a big effect. It lets `nxt[c] = new_id[nxt[p]]` and `bud[c] = new_id[bud[p]]` handle "no next" and "no buddy" without an `if`. In a version with real nodes, the same trick is `map[null] = null`.

Here is the copy in Python:

```python
p, k = head, 0
while p != 0:
    new_id[p] = n + 1 + k
    p = nxt[p]
    k += 1
p = head
while p != 0:
    c = new_id[p]
    val[c] = val[p]
    nxt[c] = new_id[nxt[p]]
    bud[c] = new_id[bud[p]]
    p = nxt[p]
```

The operations after the copy are one array read or write each.

Let's run the first sample by hand. `n = 4`, `h = 3`, values `12, 7, 30, 18`, next `4, 0, 1, 2`, buddies `2, 3, 0, 1` (for cards 1 to 4).

Pass 1 walks `3 → 1 → 4 → 2`:

```text
k   card p   new_id[p]
0   3        5
1   1        6
2   4        7
3   2        8
```

Pass 2 fills the copies:

```text
card p   copy c   val[c]   nxt[c] = new_id[nxt[p]]   bud[c] = new_id[bud[p]]
3        5        30       new_id[1] = 6             new_id[0] = 0
1        6        12       new_id[4] = 7             new_id[2] = 8
4        7        18       new_id[2] = 8             new_id[1] = 6
2        8        7        new_id[0] = 0             new_id[3] = 5
```

Now the operations:

```text
op            reads / writes               print
bud 6         bud[6] = 8                    8
setval 1 99   val[1] = 99
val 6         val[6] = 12 (not 99)          12
setbud 2 4    bud[2] = 4
bud 8         bud[8] = 5 (not 4)            5
nxt 7         nxt[7] = 8                    8
val 1         val[1] = 99                   99
bud 2         bud[2] = 4                    4
```

The output `8, 12, 5, 8, 99, 4` matches. Look at `val 6` and `bud 8`: both read a copy right after its original changed, and both show the old data. That is what "deep" promises.

Let's also run the second sample. `n = 2`, `h = 2`, chain `2 → 1`, so `new_id[2] = 3` and `new_id[1] = 4`. Card 2 (value 9, buddy 1) becomes copy 3 with buddy `new_id[1] = 4` and next `new_id[1] = 4`. Card 1 (value 4, buddy 2) becomes copy 4 with buddy `new_id[2] = 3` and next 0.

```text
op            reads / writes               print
bud 3         bud[3] = 4                    4
nxt 4         nxt[4] = 0                    0
setbud 3 0    bud[3] = 0
bud 3         bud[3] = 0                    0
bud 2         bud[2] = 1 (not 0)            1
setval 4 50   val[4] = 50
val 1         val[1] = 4 (not 50)           4
val 4         val[4] = 50                   50
```

The output `4, 0, 0, 1, 4, 50` matches. This time the edits are on the **copy**, and the original does not see them.

### One pass or two?

Could we copy in a single walk? With a hash map and real nodes, yes: when you meet a buddy whose copy does not exist yet, create that copy on the spot and store it in the map; when the walk reaches that card later, it finds its copy already made. That is a well-known one-pass variant.

Here it does not work as easily, because the **numbering** of the copies depends on the place in the chain, and a buddy that is further along the chain has a place we do not know yet. We would have to create a copy without an id and fix the id later, which is more code than a second pass. Two passes are the honest choice: the first one learns the shape (every card's place), the second one uses it.

### One more hand run

Let's try a small roster where a card is its own buddy and two cards share a buddy: `n = 3`, `h = 2`, chain `2 → 3 → 1`, buddies `1 → 1`, `2 → 2`, `3 → 2`.

```text
pass 1:  new_id[2] = 4, new_id[3] = 5, new_id[1] = 6
pass 2:  copy 4 (of 2): buddy new_id[2] = 4    (its own buddy)
         copy 5 (of 3): buddy new_id[2] = 4    (shares a buddy with copy 4)
         copy 6 (of 1): buddy new_id[1] = 6    (its own buddy)
```

So `bud 4`, `bud 5`, `bud 6` print `4, 4, 6`. No special case was needed for the self-buddy or the shared buddy: the map simply sends each old id to its new id.

### The other method: weaving

The lesson also showed a way to copy a list with an extra arrow **without** a map: weave each copy right after its original (`A → A' → B → B' → ...`), set each copy's extra arrow as `A'.extra = A.extra.next`, and then unweave the two lists. It uses O(1) extra space instead of O(n).

In this problem we have arrays and a numbering rule for the copies, so the map is the simpler choice: `new_id` costs `n` integers, and our arrays already cost `3n`. With real nodes and no numbering rule, weaving is the classic answer when the interviewer asks for O(1) extra space. Both run in O(n).

Here is weaving traced on the first sample, writing `3'` for the copy of card 3 and so on. Step 1 links each copy right after its original:

```text
3 -> 3' -> 1 -> 1' -> 4 -> 4' -> 2 -> 2' -> 0
```

Step 2 sets the copies' buddies through the woven chain: the copy of `p`'s buddy is "the card right after `p`'s buddy".

```text
3' : buddy of 3 is 0          -> 0
1' : buddy of 1 is 2, 2.next  -> 2'
4' : buddy of 4 is 1, 1.next  -> 1'
2' : buddy of 2 is 3, 3.next  -> 3'
```

Step 3 unweaves: every original gets back its old `next` (`3 → 1 → 4 → 2`), and the copies get `3' → 1' → 4' → 2'`. With our numbering, `3', 1', 4', 2'` are `5, 6, 7, 8`, and the buddies `0, 8, 6, 5` match pass 2 of the map method exactly. The trick works because, while the lists are woven, the copy of any card is always **one step after it**: the woven chain itself is the map.

### Wrong turns

A wrong turn worth seeing: "copy the buddy arrow as it is".

```java
bud[copy] = bud[p];  // still an old id
```

The copy's values and `next` arrows are right, but every buddy points into the **original** roster. On the first sample, `bud 6` prints 2 (an original card) instead of 8. **Lesson: in a deep copy, every arrow must be translated, not only the ones that are easy to translate.**

A second wrong turn: "the copy of card `i` is card `n + i`".

```cpp
nxt[n + i] = nxt[i] ? n + nxt[i] : 0;
bud[n + i] = bud[i] ? n + bud[i] : 0;
```

This is a real deep copy: every arrow points into the copy, and the copy shares nothing. But the statement numbers the copies **in list order**, and here they are numbered in index order. Whenever the chain is not `1, 2, ..., n`, the ids are wrong. On the first sample, `bud 6` reads the copy of card 2, whose buddy is `n + 3 = 7`, and prints 7 instead of 8. **Lesson: read how the output names things; a correct structure under the wrong names still prints wrong numbers.**

A third wrong turn is the shallow copy:

```python
alias[n + 1 + k] = p   # copy id n+1+k is just another name for card p
```

Now `val 6` reads card 1 itself, `bud 6` returns card 1's buddy, an **original** id, and `setval 1 99` is visible through card 6. On the first sample the very first answer, `bud 6`, is already wrong (2 instead of 8). **Lesson: a copy that shares nodes is not a copy; check by changing one side and reading the other.**

Here is what the three wrong copies print on the first sample, next to the right answers:

```text
op        right   untranslated buddy   index order   shallow
bud 6     8       2                    7             2
val 6     12      12                   7             99
bud 8     5       3                    5             4
nxt 7     8       8                    5             2
val 1     99      99                   99            99
bud 2     4       4                    4             4
```

Every wrong copy gets the last two lines right: they only read the original. Each one fails on a line that reads the **copy**, and each one fails in its own way. The shallow copy is the only one that shows `99` for `val 6`: the change to card 1 leaked into the copy.

The fourth is the slow brute force: correct, but `O(n²)` walking for the buddies.

### Why a shallow copy is so easy to write by accident

In most languages, copying a **container of nodes** copies the references, not the nodes. In Python, `copy = cards[:]` or `list(cards)` gives a new list holding the **same** card objects. In Java, `Arrays.copyOf(cards, n)` and `cards.clone()` do the same for an array of objects. In C++, copying a `vector<Node*>` copies the pointers. Each of these looks like "a copy", runs without error, and prints correct values, right up to the first change. That is why this problem changes cards **after** the copy: a shallow copy cannot survive a `setval` on the original followed by a `val` on the copy.

With the array representation of this problem, the same mistake shows up as "the copy id `n + 1 + k` is just another name for card `p`". The arrays never get new entries for the copy, so there is nothing to keep apart.

### The rules that must stay true after the copy

Two facts describe a correct deep copy, and both are easy to check on small cases:

1. **Same shape.** For every original card `p` with copy `c`: `val[c] = val[p]`, `nxt[c] = new_id[nxt[p]]` and `bud[c] = new_id[bud[p]]`. Following arrows in the copy gives the same pattern as in the original, with every id translated.
2. **Nothing shared.** Every arrow of a copy card points at a copy card or at 0, and the copy cards are new entries in the arrays.

Fact 1 is what pass 2 writes. Fact 2 follows from fact 1, because `new_id` only returns copy ids (or 0). A quick test of your own code: after the copy, walk the copy from `n + 1` by `next` and check that you see `n + 1, n + 2, ..., 2n`, and that every buddy you meet is 0 or between `n + 1` and `2n`.

### Why the map is O(1) per lookup

Some learners use a hash map (`unordered_map`, `HashMap`, `dict`) from node to copy. That is the textbook form, and it works: each lookup is O(1) on average. Here the old cards are numbered `1..n`, so a plain array indexed by the old id does the same job with no hashing at all. Whenever your "nodes" are small integers, an array is the fastest map you can have.

### How the tests catch each mistake

Each wrong idea has tests made for it. Lists in index order make the "copy of `i` is `n + i`" idea look right, so most tests use a random order, where it fails at once. Buddies that point far away along the chain make the walk-to-find-each-buddy idea cost about `n² / 2` steps on `2.5 · 10^4` cards. Operations that change originals and then read copies (and the other way round) catch shallow copies. And tests where every card has a buddy, including buddies that are the card itself, catch copies that leave buddy ids untranslated.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does pass 1 number the copies by **place in the chain**, starting at `n + 1` for the head? Yes.
- Is `new_id[0] = 0`, so "none" stays "none"? Yes.
- Does pass 2 translate **both** arrows, `next` and `buddy`? Yes.
- Are the arrays big enough for `2n + 1` cards? Yes.
- After the copy, does every operation touch exactly one card? Yes.
- Do we print only for `val`, `bud` and `nxt`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking. The two loops look almost the same; the only difference is that the first one writes the map and the second one reads it.

## Testing / Reflection

Let's watch the code on the first sample, step by step: pass 1 hands out the copy ids in list order, and pass 2 fills each copy, translating its arrows through `new_id`.

[[visual:buddy-dry-run]]

### What is the time complexity?

Pass 1 and pass 2 each walk the chain once: `O(n)`. Each operation is one array access: `O(1)`. The time complexity is `O(n + q)`, about `7 · 10^4` steps, against `O(n² + q)` for the walk-to-find-each-buddy brute force, about `3 · 10^8` steps. In time, that is a few milliseconds against well over a minute in Python.

Each operation after the copy is one read or write in an array, so even `2 · 10^4` operations are nothing next to the copy itself. In the real-node version, the operations would need a way to find card `x` by its id, an array of `2n + 1` node pointers, which is again O(1) per lookup.

### What is the space complexity?

The copy itself needs `n` new cards, and the map `new_id` needs `n + 1` integers: `O(n)` extra. Weaving would avoid the map, but not the `n` new cards, which are the answer.

### Interesting observations

- The `next` arrows of the copy turn out to be very simple: `n + 1 → n + 2 → ... → 2n → 0`. Only the buddies need the map. In a problem where copies are numbered by index, it would be the other way round.
- A card that is its own buddy (`bud[p] = p`) needs no special code: `new_id[p]` is its own copy.
- Two cards with the same buddy keep the same buddy in the copy: the map sends equal inputs to equal outputs.
- The original roster is never changed by the copy. Both passes only read the original cards and only write the copy cards.
- Each entry of `new_id` is written once, in pass 1, and read once for the card's own copy, plus once for every arrow that points at the card.
- After the copy, a `setbud` can link a copy card to an original card. That is allowed: it is an **edit**, not part of the copy. The deep-copy rule only applies at the moment of copying.

### Common mistakes

- Copying buddy ids as they are, so the copy's buddies point into the original.
- Numbering the copies by index instead of by place in the chain.
- Making a shallow copy that shares cards with the original.
- Trying to set buddies in the first pass, before later cards have copy ids.
- Walking pass 2 by index (`for p in 1..n`) instead of along the chain: that also works for the arrows, because `new_id` is complete, but it is easy to then number the copies by index too.
- Forgetting `new_id[0] = 0`, so "no buddy" becomes a random id, or an out-of-range read.
- Sizing the arrays for `n` cards instead of `2n + 1`.
- Reading `setval` and `setbud` with too few numbers: they have three words, the queries have two.
- Building the copy, then applying the operations only to the copy, or only to the original: `x` can name either roster.

### Edge cases our tests check

One card with and without a buddy, one card that is its own buddy, two cards that are each other's buddy, every buddy being the head, chains in index order and in reverse index order, no buddies at all, every card its own buddy, all originals changed after the copy, copies changed and originals read, and `2.5 · 10^4` cards with buddies far away in the chain.

### Interview follow-ups

- "Do it with O(1) extra space." Weave the copies into the original chain, set the buddies through `buddy.next`, then unweave. With arrays, the "next" of an original temporarily points at its copy.
- "The list is circular." Walk with the stopping rule "until back at the head" in both passes; the copy is circular too: the last copy's `next` is `n + 1`.
- "The list is doubly linked: copy `prev` too." One more line in pass 2: `prv[c] = new_id[prv[p]]`.
- "Copy only the part of the roster from card `x` onwards." Start both passes at `x` instead of `h`; buddies that point before `x` have no copy, so the problem must say what they become (usually 0).
- "Copy a whole graph, not a list." The same map, filled by a BFS or DFS instead of a walk: create a node's copy the first time you meet it, and translate every edge through the map.

- "How would you test a deep copy?" Build the copy, then change every original card (values and buddies) and check that the copy still matches a snapshot taken before the changes. Then do the same with the roles swapped. Random small rosters, with random buddies including 0 and self, find every bug above in a few dozen tries.

**Reflection: a deep copy is a translation; build the dictionary "old node → new node" first, and then every arrow, however wild, is copied by looking it up.**
