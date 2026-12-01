## Problem

**A spike of `n` slips is a chain: `h` is the top slip and `next[i]` is the slip below `i` (`0` = none). The token numbers never go down along the chain. Keep only the first slip of each token by relinking, with `O(1)` extra memory, and print how many slips were removed and the tokens that are left.**

```text
Input                                  Output
1                                      3
7 5                                    2041 2042 2045 2048
2045 2041 2045 2048 2041 2045 2042
6 7 4 0 2 3 1
```

From slip 5 the chain is `5 2 7 1 6 3 4`, and the tokens along it are `2041 2041 2042 2045 2045 2045 2048`. One extra `2041` and two extra `2045` slips go: 3 slips in all.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, the most useful question here is "is the list sorted?" The answer is yes, and it changes everything: it turns "have I seen this value anywhere before?" into "is it the same as the one just before?"

Let's break the statement into its **key parts**:

- Each spike is a **chain of links**: `h` is the top slip, `next[i]` is the slip below `i`.
- The tokens **never go down** along the chain. So equal tokens always sit in one **block**, next to each other.
- From each block we keep the **first** slip (nearest the top) and remove the rest.
- We remove by **relinking**: the slip above a removed slip now links to the slip below it.
- We print **two** lines per spike: the number removed, then the tokens left.

Before any logic, let's write the shape of the function we will fill in:

```cpp
int removeDuplicates(const vector<int>& tok, vector<int>& nxt, int head) {
    // walk down; unlink every slip whose token equals the kept slip above it
    // return how many slips were unlinked
}
```

We don't know every line yet. But we know what goes in (tokens, links, the top slip) and what comes out (a count). The new chain lives inside `nxt`, and its top is still `head`.

### Questions about the input

- Can a spike have one slip? **Yes.** Then nothing is removed.
- Can every slip have the same token? **Yes.** Then only the top slip is left.
- Can there be no repeats at all? **Yes.** Then we print `0` and the same tokens.
- Can a token appear three or more times? **Yes.** This case breaks a common first attempt.
- Are the slip labels `1, 2, 3, …` along the chain? **No.** Only the chain gives the order.
- How big? **Up to `10^4` spikes, with at most `5 · 10^4` slips in total, tokens up to `10^5`.**

### Questions about the output

- Can the top slip be removed? **No.** It is always the first slip of its token. So the list never becomes empty.
- What do we print? **The count**, then the **tokens** (not the slip labels) of the slips left.

> **Note:** "The top never changes" is a gift. Many delete problems need a dummy node because the first node might go. Here it cannot, so we can start the walk at the head itself.

### Choosing what to store

The input is already an **array pool**: slip `i` is node `i`, `tok[i]` is its value and `nxt[i]` is its `next`, with `0` as null. We need no dummy and no extra arrays, just a pointer `cur` and a counter.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first. We write each spike by token, top first.

```text
4 4 5          ->  4 5          removed 1
```

**Why this example?** The simplest repeat: one pair. The first `4` must link straight to `5`.

```text
9 9 9 10       ->  9 10         removed 2
```

**Why this example?** Three equal tokens in a row. After the second `9` is removed, the slip below the first `9` is the **third** `9`, which is also a repeat. Code that moves on after each removal never compares the first `9` with the third one.

```text
3 4 4          ->  3 4          removed 1
```

**Why this example?** The repeat is at the very **bottom**. A loop that stops one slip too early never looks at the last pair.

We will use the first sample for the hand run. It has a pair at the top, a run of three in the middle and a single token at the bottom.

Some observations:

- Because the tokens are sorted, a slip is a repeat **exactly when** its token equals the token of the kept slip just above it. One comparison per slip is enough.
- To remove a slip, we change the link of the slip **above** it. So we stand on a kept slip, `cur`, and look at the slip below it, `nxt[cur]`.
- The top slip is always kept, so `cur` can start at `head` with no dummy.
- Each slip is compared once and removed at most once, so `O(n)` per spike is the goal.

### Brute force

The most direct idea copies instead of relinking. Walk the chain and copy each token that differs from the last token copied.

```python
keep = []
cur = head
while cur != 0:
    if not keep or keep[-1] != tok[cur]:
        keep.append(tok[cur])
    cur = nxt[cur]
removed = n - len(keep)
```

It is correct and `O(n)`, and it is the **checker** we use for small tests. But it builds a second list. In a real program, the list is shared with other code that holds its head, and the task is to fix the list itself, with `O(1)` extra memory.

There is also a slow idea that forgets the list is sorted: for every slip, walk the kept slips from the top and ask "is this token already there?". That works for any list, sorted or not. But each check can walk the whole kept part, so a spike of `5 · 10^4` different tokens costs about `1.25 · 10^9` steps. Our `anti` test is exactly such a spike, and this idea runs out of time. **Sortedness is the hint you were given; use it.**

### Optimal

Let's remove one repeat with boxes and arrows. `cur` stands on the first `9`:

```text
before:   cur -> [9] -> [9] -> [9] -> [10] -> 0
after 1:  cur -> [9] ---------> [9] -> [10] -> 0     nxt[cur] = nxt[after]
after 2:  cur -> [9] ----------------> [10] -> 0     nxt[cur] = nxt[after]
```

Each removal is one line: `nxt[cur] = nxt[after]`, where `after = nxt[cur]`. And here is the key step: **after a removal, `cur` stays**. The slip now below `cur` is new, and it may be another `9`. Only when the slip below has a **different** token do we move `cur` down onto it.

```python
def remove_duplicates(tok, nxt, head):
    removed = 0
    cur = head
    while nxt[cur] != 0:
        after = nxt[cur]
        if tok[after] == tok[cur]:
            nxt[cur] = nxt[after]
            removed += 1
        else:
            cur = after
    return removed
```

Let's run the first sample by hand. The chain is `5 2 7 1 6 3 4` with tokens `2041 2041 2042 2045 2045 2045 2048`.

```text
cur  after  tok[after]  action                  removed  chain from the top
5    2      2041        nxt[5] = nxt[2] = 7     1        5 7 1 6 3 4
5    7      2042        new token, cur = 7      1        5 7 1 6 3 4
7    1      2045        new token, cur = 1      1        5 7 1 6 3 4
1    6      2045        nxt[1] = nxt[6] = 3     2        5 7 1 3 4
1    3      2045        nxt[1] = nxt[3] = 4     3        5 7 1 4
1    4      2048        new token, cur = 4      3        5 7 1 4
4    -      -           nxt[4] = 0, stop        3        5 7 1 4
```

The function returns `3`, and the walk from slip 5 prints `2041 2042 2045 2048`. It matches.

Look at rows 4 and 5: `cur` stays on slip 1 for two removals in a row. That is how a run of three equal tokens shrinks to one. And look at the last real row: the bottom slip `4` was compared like every other slip, because the loop runs while `cur` has **any** slip below it.

Now the second sample's middle spike: five slips of token `300`. `cur` is the top slip, and it never moves: each round removes the slip below it, four times, until `nxt[cur]` is `0`. The count is `4`, and one `300` is left. The other two spikes of that sample are the quiet cases. The one-slip spike never enters the loop, because the top slip has nothing below it, so the count stays `0`. The spike `1 2 3` enters the loop twice, and both times the slip below has a new token, so `cur` simply walks down and nothing changes.

With real nodes the loop reads the same, one arrow at a time. In C++ it becomes `while (cur->next)`, the test is `cur->next->tok == cur->tok`, and the removal is `Node* gone = cur->next; cur->next = gone->next; delete gone;`. The order of those three steps matters: read `gone->next` **before** the `delete`, never after. In Java the removal is just `cur.next = cur.next.next;` and the garbage collector frees the slip once nothing points to it. The array version and the pointer version are the same boxes and arrows, drawn in two ways.

> **Note:** "Stay after a removal, move only after a keep" is the same rule you saw when deleting by value. It shows up every time a loop removes nodes from the list it is walking. If your `cur = next` line runs on both branches, ask whether the new neighbour was ever checked.

Why is this always right? Keep this sentence true before every round: **"the chain from `head` to `cur` holds exactly one slip of each token seen so far, in order, and `cur` holds the largest of them."** At the start it is true: only the top slip is seen. If the slip below has the same token as `cur`, it is a repeat (sorted order means it can only equal the last token), and removing it keeps the sentence true. If it has a new token, it is the first slip of that token, and `cur` moves onto it: still true. When nothing is below `cur`, every slip has been seen.

Now four wrong turns worth seeing.

**Wrong turn 1: move on after a removal.**

```cpp
if (tok[after] == tok[cur]) {
    nxt[cur] = nxt[after];
    removed++;
}
cur = nxt[cur];   // runs after a removal too
```

On `9 9 9 10` it removes the second `9` and then steps onto the third `9`, so the output is `9 9 10`. Pairs still work, so a quick test with only pairs passes. **Lesson: after you unlink the next node, the node behind `cur` is unchecked. Do not move.**

**Wrong turn 2: boxed integers in Java.** If the node stores an `Integer` (as a `List<Integer>` or a generic node does), `cur.next.token == cur.token` compares two **objects**, not two numbers. Java keeps one shared object for each value from `-128` to `127`, so small tokens happen to compare equal, and `2045` does not. Nothing is removed on the first sample. **Lesson: compare boxed numbers with `.equals()`, or unbox them to `int` first.**

**Wrong turn 3: stop one slip early.** A loop like `while nxt[cur] != 0 and nxt[nxt[cur]] != 0` looks careful but never compares the last pair. `3 4 4` stays `3 4 4`. **Lesson: the loop should run while there is a slip to compare with, and that is `nxt[cur] != 0`, nothing more.**

**Wrong turn 4: ignore the order.** The "seen anywhere before?" scan from the brute force section is correct, but `O(n^2)`. **Lesson: when the input promises an order, ask what it lets you skip.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `cur` start at `head`, and is that safe? Yes, the top slip is never removed.
- Is the loop condition `nxt[cur] != 0`, so the last pair is checked? Yes.
- After a removal, does `cur` stay? Yes. After a new token, does it move to `after`? Yes.
- Do we compare `int` values, not objects? Yes.
- Do we print the count line first, then the tokens? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is one slip below `cur`, either unlinked (`cur` stays) or kept (`cur` moves).

[[visual:slips-dry-run]]

### What is the time complexity?

Each round of the loop either removes the slip below `cur` or moves `cur` down by one. A slip can be removed once or passed once, so a spike of `n` slips takes at most `n - 1` rounds. The time complexity is `O(n)` per spike and `O(sum of n)`, at most `5 · 10^4`, for the whole input. The scan idea was `O(n^2)`.

### What is the space complexity?

We use `cur`, `after` and the counter. That is `O(1)` extra space. The brute force needed a list of up to `n` tokens.

### Interesting observations

- The count can also be found as `n` minus the number of slips left, but counting inside the loop costs nothing and checks itself: the two numbers must agree.
- A removed slip still holds its old `next`. Nothing points to it, so it does no harm. With real C++ nodes you would read `after->next` and then `delete after`.
- The same loop removes repeats from any list where equal values are **grouped**, sorted or not. Sorting is just one way to promise grouping.
- If the list were not sorted, you would need a set of seen tokens (extra memory) or the slow scan. That is the trade the sorted order saves you from.
- The loop never looks back. Every decision uses only `cur` and the slip right below it, which is why one pass and two variables are enough.
- On a spike with no repeats at all, the loop does `n - 1` comparisons and changes no link; on a spike where every token is the same, it does `n - 1` removals and `cur` never moves. Both are still `O(n)`.
- There is no dummy here, and none is needed, because the first node always stays. Compare that with deleting by value, where the head can go and the dummy earns its place.

### Common mistakes

- Moving `cur` after a removal, so the third copy of a token survives.
- Comparing `Integer` objects with `==` in Java.
- Stopping the loop before the last pair.
- Counting the slips left instead of the slips removed.
- Printing slip labels instead of tokens.
- Searching the whole kept list for each slip, which is far too slow.

### Testing against the brute force

The copy-the-new-tokens brute force is a perfect partner for a stress test. Generate short spikes with long runs of the same token, spikes where every token is the same, spikes whose last two tokens are equal, and spikes with tokens above `127`. The "move on" bug needs a run of three, the "stop early" bug needs a pair at the bottom, and the `Integer` bug needs any repeat above `127`. Compare both output lines, not only the count. A program can print the right tokens with the wrong count (it counted the slips left) or the right count with the wrong tokens (it removed the wrong copy), and each check alone would miss one of those. Finally, run the slow scan and the fast loop on one spike of `5 · 10^4` different tokens and time them: the gap is the whole point of using the sorted order.

### Edge cases our tests check

One slip, two equal slips, two different slips, three equal in a row, a repeat only at the bottom, a repeat only at the top, small tokens below `128`, every token exactly twice, every token the same (`49999` removed), `5 · 10^4` different tokens (nothing removed, and the `anti` test for the slow scan), and thousands of short spikes in one input.

### Interview follow-ups

- "Remove **every** slip whose token repeats, keeping only tokens that appear once." Now the first slip of a repeated block must go too, so the head can change. Use a dummy, and skip whole blocks of equal tokens.
- "Keep at most two slips of each token." Count the length of the current block, and unlink a slip only when the block already has two.
- "The list is not sorted." Use a hash set of tokens already kept: `O(n)` time but `O(n)` extra memory.
- "Do it recursively." First clean the list below the head, then compare the head with its new next node and unlink that node if the tokens match. It is short, but its depth is `n`, which is too deep for `5 · 10^4` slips in some languages.

**Reflection: in a sorted list, a repeat is always right next to its twin, so compare each node with the one before it, unlink with one link change, and stay after a removal.**
