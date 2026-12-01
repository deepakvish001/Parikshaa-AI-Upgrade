## Problem

**Start at card `s`. Follow the arrows `nxt` from card to card until you reach `0`, and print the value on every card you read.**

```text
Input                  Output
6 3                    10 25 40 30 15
40 15 10 99 25 30
6 0 5 1 1 2
```

The team reads card 3 (10), card 5 (25), card 1 (40), card 6 (30) and card 2 (15). Card 2 says `0`, so the hunt ends. Card 4 is never read.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most useful question is: "how do I know where the chain ends?"

Let's break the statement into its **key parts**:

- The cards are **nodes**. `val[i]` is the value of node `i`.
- `nxt[i]` is the **arrow** of node `i`. It holds the number of another node, the way a pointer holds an address.
- `0` is **null**: it means "no next node".
- We start at `s` and print values **in the order we read them**, not in the order of the card numbers.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> walkChain(int start, const vector<int>& val, const vector<int>& nxt) {
    // cur starts at start
    // while cur is a real card: take val[cur], then move cur to nxt[cur]
}
```

We don't know every line yet, but we know the input (a start and two arrays), the output (a list of values) and the rough idea (one variable that walks).

### Questions about the input

- Can the chain be just one card? **Yes**, when `nxt[s] = 0`.
- Is card `s` a real card? **Yes**, `1 ≤ s ≤ n`.
- Can the chain loop back? **No**, it always ends at `0`.
- Can a card off the chain point into it? **Yes**, and it does not matter.
- How many cards? **Up to 50000.**

### Questions about the output

- Can the answer be empty? **No**, card `s` is always read.
- How many numbers? **Between 1 and `n`.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
n = 1, s = 1, val = [7], nxt = [0]   ->  7
```

**Why this example?** It is the smallest chain. The first card is also the last one, and it must still be printed.

```text
n = 4, s = 1, val = [5, 8, 2, 6], nxt = [0, 1, 2, 3]   ->  5
```

**Why this example?** Cards 2, 3 and 4 all lead back to card 1, but the team starts at card 1, whose arrow is `0`. The arrows point **backwards** here, so walking `1, 2, 3, 4` in index order would print the wrong cards.

```text
n = 6, s = 3, val = [40, 15, 10, 99, 25, 30], nxt = [6, 0, 5, 1, 1, 2]   ->  10 25 40 30 15
```

**Why this example?** The chain jumps around: 3, 5, 1, 6, 2. One card (4) is off the chain and points into it.

Some observations:

- Every card has **exactly one** arrow. So from any card there is only one way forward. No choices, no search.
- The loop must stop when the **current card** is `0`, not when the next one is `0`.
- We never need card numbers in order. We only need `nxt`.

### Brute force

The most literal idea is to build real objects first. Make a `Card` object for each `i`, then set `cards[i].next = cards[nxt[i]]` (or `null` when `nxt[i]` is `0`). Then walk with a reference:

```python
cur = cards[s]
while cur is not None:
    print(cur.value)
    cur = cur.next
```

This is exactly the boxes-and-arrows picture from the lesson. It is correct. It costs `O(n)` extra objects, which is fine here. It is our `brute.py`.

### Optimal

We don't need the objects. The arrays **are** the nodes: index `i` plays the role of an address, `nxt[i]` plays `cur->next`, and `0` plays `nullptr`. This is the CP array pool.

- Start: `cur = s`.
- While `cur != 0`: record `val[cur]`, then `cur = nxt[cur]`.

```python
def walk_chain(start, val, nxt):
    seen = []
    cur = start
    while cur != 0:
        seen.append(val[cur])
        cur = nxt[cur]
    return seen
```

Let's run it by hand on the first sample, from the start:

```text
cur = 3   val[3] = 10   seen = [10]               next is nxt[3] = 5
cur = 5   val[5] = 25   seen = [10, 25]           next is nxt[5] = 1
cur = 1   val[1] = 40   seen = [10, 25, 40]       next is nxt[1] = 6
cur = 6   val[6] = 30   seen = [10, 25, 40, 30]   next is nxt[6] = 2
cur = 2   val[2] = 15   seen = [..., 30, 15]      next is nxt[2] = 0
cur = 0   stop
```

Five cards, five values, and the loop stops on `cur = 0`.

> **Note:** `cur = nxt[cur]` moves only the variable `cur`. The arrays never change. This is the lesson's rule: "an arrow move is not an object change".

A wrong turn worth seeing: "stop when there is no next card".

```cpp
while (nxt[cur] != 0) {
    print(val[cur]);
    cur = nxt[cur];
}
```

On the first sample it prints `10 25 40 30` and misses 15, because card 2 has `nxt = 0` and the loop ends before printing it. **Lesson: test the node you are standing on (`cur != 0`), not its neighbour.** The condition `cur->next != nullptr` is only for when you want to stop **on** the last node, for example to add a node after it.

A second wrong turn is `cur = cur + 1`. In an array the next element is next door. In a chain the next node can be anywhere. The arrow is the only truth.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the loop test `cur != 0`, so the last card is printed? Yes.
- Does it move with `cur = nxt[cur]`, never `cur + 1`? Yes.
- Is index 0 a safe dummy, never read? Yes, the loop stops before reading it.
- Are values small enough for `int`? Yes, at most `10^6`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: `cur` jumps from card to card along the arrows, and each value joins the list.

[[visual:treasure-dry-run]]

### What is the time complexity?

Each card on the chain is read once, so the walk takes `O(L)`, where `L ≤ n` is the chain length. Reading the input is `O(n)`, so the time complexity is `O(n)`.

### What is the space complexity?

`O(n)` for the two arrays and the answer. The walk itself needs one variable, `cur`.

### Interesting observations

- The same three lines walk every linked list you will meet: start, check null, move.
- Index 0 as null makes the arrays 1-based. Many CP programs use `-1` as null with 0-based arrays instead. Both work; just be consistent.
- If the chain could loop, this walk would never end. The problem promises no loop; a later chapter teaches how to detect one.

### Common mistakes

- `while (nxt[cur] != 0)`: the last card is lost.
- `cur = cur + 1`: walking memory, not arrows.
- Walking exactly `n` times: after the end, `cur` is `0` and the dummy value 0 is printed again and again.
- Starting with `cur = nxt[s]`: the first card is skipped.

### Edge cases our tests check

A chain of one card, arrows that point backwards, a chain that uses every card, cards off the chain that point into it or form their own loops, equal values on different cards, and 50000 cards.

### Interview follow-ups

- "Return the number of cards instead." Count in the same loop.
- "The arrows might loop. What then?" Keep a visited mark and stop at the first repeat, or wait for the fast and slow pointer chapter.
- "Build it with real pointers." Make `n` nodes with `new`, link them, and the loop becomes `for (Node* p = head; p != nullptr; p = p->next)`.

**Reflection: an array index can be an address. Once you see `nxt[cur]` as `cur->next` and `0` as `nullptr`, every chain problem becomes the same small loop.**
