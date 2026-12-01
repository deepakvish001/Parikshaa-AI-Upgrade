## Problem

**The balls of an innings are a linked list given as arrays. Walk it from the head, count the balls that scored exactly `x` runs, and print their positions along the list.**

```text
Input                  Output
1                      3 2 4 6
6 4 4
4 4 4 1 6 0
5 6 0 2 3 1
```

The chain is `4 → 2 → 6 → 1 → 5 → 3`. The balls in order scored `1 4 0 4 6 4`, so balls 2, 4 and 6 scored 4 runs.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here ask "do you want the card numbers or the ball numbers?" The two are different, and only one is right.

Let's break the statement into its **key parts**:

- The cards are a **singly linked list**: `h` is the head, `next[i]` is the card after card `i`.
- The **ball number** is the position along the list, from **1** at the head. This is important: it is not the card number.
- We want **every** ball with exactly `x` runs, not just the first.
- We print the **count**, then the positions in order; just `0` if none.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> findAll(const vector<int>& run, const vector<int>& nxt, int head, int x) {
    // walk from head; count positions from 1
    // record the position of every node whose run equals x
}
```

We don't know every line yet. But we know it only reads the list. Nothing is inserted or deleted.

### Questions about the input

- Are the cards in ball order? **No.** Only the links give the order.
- Can `x` be 0? **Yes.** A dot ball is a real value, not "nothing".
- Can every ball match? **Yes.** Can none? **Yes.**
- How many cards? **Up to 5 · 10^4 in all.**

### Questions about the output

- Positions from 0 or from 1? **From 1.**
- In what order? **Increasing**, which is the order of the walk.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
cards 1..5 in order, runs 1 0 1 0 1, x = 1    ->  3 1 3 5
```

**Why this example?** Here card `i` is ball `i`, so card numbers and ball numbers agree. A wrong program can pass this case, so it cannot be our only test.

```text
chain 2 -> 1, run[2] = 3, run[1] = 0, x = 0    ->  1 2
```

**Why this example?** The match is card 1 but ball 2. It separates labels from positions in the smallest way.

```text
chain 6 -> 5 -> 4 -> 3 -> 2 -> 1, x = 4, balls 1 and 6 match    ->  2 1 6
```

**Why this example?** The matches are far apart. A program that stops at the first match prints `1 1`.

We will use the first sample for the hand run: a shuffled chain with three matches.

Some observations:

- The list does not know positions. We **count** them ourselves as we walk.
- Every node must be visited, because any of them can match.
- The answer is always in increasing order without any sorting, because the walk meets the balls in the order they were bowled.

### Brute force

A direct idea is to first copy the list into an array in ball order. Then the position is the array index plus 1.

```python
order = []
cur = head
while cur != 0:
    order.append(run[cur])
    cur = nxt[cur]
found = [i + 1 for i in range(len(order)) if order[i] == x]
```

It is correct and O(n). It uses a second array of size `n`, which we do not need.

### Optimal

Walk the list once and keep a counter `pos` that goes up by 1 at every node:

```python
def find_all(run, nxt, head, x):
    found = []
    pos = 0
    cur = head
    while cur != 0:
        pos += 1
        if run[cur] == x:
            found.append(pos)
        cur = nxt[cur]
    return found
```

`pos` goes up **before** the check, so the head is position 1.

Let's run the first sample by hand. `x = 4`:

```text
cur  pos  run[cur]  match?
 4    1      1
 2    2      4      yes -> found = [2]
 6    3      0
 1    4      4      yes -> found = [2, 4]
 5    5      6
 3    6      4      yes -> found = [2, 4, 6]
 0    stop
```

Output: `3 2 4 6`.

> **Note:** If we had printed `cur` instead of `pos`, we would print `3 2 1 3`: cards 2, 1 and 3. Those are labels from the shuffled box, not ball numbers.

A wrong turn worth seeing: `if run[cur] == x: found.append(pos); break`. That is the **search** loop from the lesson, which stops at the first match. Here we need a **count**, so the walk always goes to the end. **Lesson: decide first whether you need one match or all of them; it decides whether the loop may stop early.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the walk follow `next`, not the index order? Yes.
- Does `pos` start at 0 and go up **before** the check? Yes.
- Do we record `pos`, not `cur`? Yes.
- Does the walk go to the end, with no `break`? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each node gets the next ball number, and the three matches are recorded.

[[visual:balls-x-runs-dry-run]]

### What is the time complexity?

One walk over `n` nodes: the time complexity is O(n) per innings and O(5 · 10^4) in all.

### What is the space complexity?

O(1) extra, besides the list of answers, which can hold up to `n` positions.

### Interesting observations

- The same loop answers many questions: count, positions, sum. Only the body changes.
- Position is something the walk creates. A node has a value and a next, but no index.
- The input arrays are already an array pool: card `i` is node `i`, `run[i]` is its value and `next[i]` its link. We never needed to build real nodes, and the walk is the same loop as with pointers.
- The answer line can be long: when every ball matches, it holds `n + 1` numbers. Build it in a string or a buffer and print it once.

### Common mistakes

- Printing card numbers instead of ball numbers.
- Counting positions from 0.
- Stopping at the first match.
- Reading cards `1 … n` in index order, ignoring `next`.

### Edge cases our tests check

`x = 0`, `x = 6`, every ball matching, no ball matching, only the first or only the last ball matching, cards in order and in reverse order, and `5 · 10^4` cards.

### Interview follow-ups

- "Answer many different `x` values fast." Walk once and store the positions for each of the 7 run values.
- "Print the card numbers too." Record the pair `(pos, cur)`.
- "Which ball was the last one with `x` runs?" Keep only the latest `pos` that matched; the answer is ready when the walk ends, with no list of answers at all.

**Reflection: a linked list has no indices; a position is just a counter that the walk carries from the head.**
