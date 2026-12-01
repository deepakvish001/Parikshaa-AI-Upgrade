## Problem

**Books stand in a row on a trolley. They are put on and taken off only at the two ends. After any of `q` operations, a question may ask for the thickest book on the trolley. Answer every question, or print `-1` for an empty trolley.**

```text
Input          Output
13             8
2 5            5
1 8            3
2 3            2
5
3
5
3
5
1 7
1 2
4
4
5
```

The row grows to `8 5 3`. Then the `8` and the `5` leave from the left, `7` and `2` come on the left, the `3` and the `7` leave from the right, and only the `2` is left. Each of the four questions sees a different thickest book, because in this sample the thickest book keeps leaving the trolley before the next question.

## Understand The Problem

This is a revision problem, so the statement does not name the tool. It talks about a library trolley. Let's find the structure in the story first, and then the trick that makes it fast.

Let's break the statement into its **key parts**:

- Books are added and removed at **both ends**, never in the middle. That is a **deque**.
- A question asks for the **maximum** of everything on the trolley right now.
- The trolley can become **empty**, and a question on an empty trolley prints `-1`.
- There are up to `10^5` operations, mixed in any order.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<int> runTrolley(const vector<pair<int, int>>& ops) {
    // ops[k] = {code, x}; return the answers of the code-5 questions, in order
}
```

We don't know the body yet. But we know the input, the output and their types.

### Questions about the input

- Can a book be taken off an empty trolley? **No**, the input never does that.
- Can two books have the same thickness? **Yes.** The answer is still one number.
- Can the trolley become empty and then fill again? **Yes**, many times.
- Can all removals happen at one end? **Yes.** And they can also switch ends again and again.
- Can a question come before any book is put on? **Yes.** The answer is then `-1`, as in our second sample.
- Do the operations have to make sense as a story, for example books taken off in the order they were put on? **No.** Any order is allowed, as long as no book is taken off an empty trolley.

### Questions about the numbers

- How thick can a book be? **At most `10^5`**, so an `int` is enough everywhere.
- How many books can be on the trolley at once? **Up to `10^5`**, if every operation puts a book on.

### Questions about the output

- One line per question, in order? **Yes.**
- What is printed for an empty trolley? **`-1`.**

> **Note:** The danger here is not a wrong answer but a slow one. A simple solution that is correct on every test can still be far too slow on one special order of operations: removals that switch ends again and again. Keep that order in mind; it decides the whole design.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's recall the tools of the module and see which one almost fits.

**A stack with running maxima.** If every entry of a stack also stores the maximum from the bottom up to it, the maximum of the whole stack is just the stored value on top. Push and pop are `O(1)`, and so is the maximum. This was the "lightest laddoo box" idea of the stack chapter, with max instead of min.

**A queue from two stacks.** A queue can be built from two stacks: push on one, pop from the other, and when the pop stack is empty, move everything across. Each item moves at most once, so it is `O(1)` amortized. With running maxima in both stacks, the queue's maximum is the bigger of the two tops. The queue chapter used this with gcd.

**Observation 1: the trolley is a deque, so both stacks must give books away.** Let the **left stack** hold the left part of the row with the leftmost book on top, and the **right stack** hold the right part with the rightmost book on top. Putting a book on the left is a push on the left stack; on the right, a push on the right stack. Taking a book off is a pop, as long as that side has books.

**Observation 2: the maximum is still easy.** Every book is in one of the two stacks, so the thickest book is the bigger of the two tops' running maxima. An empty stack does not count; two empty stacks give `-1`.

**Observation 3: the only hard moment is a removal from an empty side.** Say the left stack is empty and the left book must go. The leftmost book is at the **bottom** of the right stack. We have to move books across. The question is: how many?

Let's look at three examples before we look for speed.

```text
2 5, 1 8, 2 3, 5, 3, 5   ->  8, 5
```

**Why this example?** It is the start of our first sample. The thickest book, the 8, leaves. A solution that keeps one "thickest so far" number and only raises it still answers 8. The answer must be able to go **down**.

```text
5, 2 4, 2 4, 1 4, 5, 4, 4, 5, 3, 5   ->  -1, 4, 4, -1
```

**Why this example?** It is our second sample. Questions on an empty trolley at the start and at the end, and three books of the same thickness. The answer stays 4 while any 4 is left.

```text
1 1, 1 2, 1 3, 4, 5, 4, 5   ->  3, 3
```

**Why this example?** All books go on at the left, and all leave from the right. The right stack is empty when the first removal comes, so the left stack must give books away from its **bottom**. It is one of our edge tests.

### Brute force

The first idea is to keep the row in a deque and scan it at each question:

```python
best = -1
for x in row:
    if x > best:
        best = x
```

It is correct, and it is our `brute.py`. Putting on and taking off are `O(1)`, but a question costs the length of the row. With `5 · 10^4` books on the trolley and `5 · 10^4` questions after that, it is `2.5 · 10^9` steps. Our anti tests have exactly that shape.

The second slow idea is more interesting, because it is the queue trick copied without thinking: **when a side is empty, move the whole other stack across.** For a queue this is fine: items only ever move from the push stack to the pop stack, once each. For a deque it breaks. Put `5 · 10^4` books on the right, then take off left, right, left, right, ... The first left removal moves all books to the left stack. The next right removal finds the right stack empty and moves them all back. Every removal moves the whole row:

```text
50000 + 49999 + 49998 + ... ≈ 1.25 · 10^9 book moves
```

Our anti test with exactly this see-saw takes more than two seconds in C++ with this idea. **Lesson: "each item moves once" was a property of the queue, not of two stacks. When items can move back, the amortized argument has to be made again.**

### Optimal

The fix is small: **when a side is empty, move only half of the other stack.**

#### Splitting in half

Say the left stack is empty and we must take the leftmost book. All `m` books are in the right stack. From bottom to top they are the row from left to right. Take the bottom `half = ⌈m / 2⌉` books, the left half of the row, and put them in the left stack so that the leftmost one ends on top. The other `m - half` books stay in the right stack, in their order. Then **rebuild the running maxima of both stacks**, because the right stack lost its bottom part and its stored maxima counted those books. Now the left stack is not empty, and we pop it.

The case "right stack empty" is the mirror image, and in the references the same `refill(src, dst)` function does both.

```python
def refill(src_val, src_max, dst_val, dst_max):
    half = (len(src_val) + 1) // 2
    moving = src_val[:half]
    staying = src_val[half:]
    src_val.clear()
    src_max.clear()
    for x in staying:
        push(src_val, src_max, x)
    for x in reversed(moving):
        push(dst_val, dst_max, x)
```

Why `(len + 1) // 2` and not `len // 2`? With one book, `len // 2` is 0, nothing moves, and the pop fails. Rounding up guarantees at least one book moves.

#### Why halving makes it fast

A refill costs `m` steps: every book of the other stack is touched once. That is a lot, so we must show it cannot happen often. Use the difference between the two stacks' sizes, `D = |size(left) - size(right)|`, as a savings account:

- A push or a normal pop costs 1 step and changes `D` by at most 1.
- A refill happens when one side is empty, so just before it `D = m`. Just after it, the two sizes are `⌈m / 2⌉` and `⌊m / 2⌋`, so `D` is at most 1. The refill costs `m`, but `D` drops by about `m`.

Count each operation's cost plus the change of `D`. Normal operations count at most 2. A refill counts `m` plus a drop of about `m`, so a small number again. `D` starts at 0 and never goes below 0, so the real total cost is at most this count: `O(q)` for all `q` operations, `O(1)` **amortized** per operation. This is the **potential argument** from the amortized analysis chapter.

Compare with moving everything: then after a refill `D = m` again, the account is never paid down, and the see-saw pays `m` at every step.

#### The see-saw again, with halving

Let's run the bad pattern with the fix and count. Eight books are on the right: `a b c d e f g h`, from left to right. Then removals go left, right, left, right, ...

```text
remove left:  left empty, refill: m = 8, move a b c d (4 steps of 8)
              left top a, right top h. Pop a.        left: b c d    right: e f g h
remove right: pop h                                  left: b c d    right: e f g
remove left:  pop b                                  left: c d      right: e f g
remove right: pop g                                  left: c d      right: e f
remove left:  pop c                                  left: d        right: e f
remove right: pop f                                  left: d        right: e
remove left:  pop d                                  left: (empty)  right: e
remove right: pop e                                  both empty
```

Only the first removal paid for a refill, 8 steps; the other seven were single pops. Moving everything would have paid 8, 7, 6, 5, 4, 3, 2 and 1 steps: the whole row at every switch. After a half split the two sides are balanced, so the next refill can only come after about half the books have left. That is the amortized bound, seen on a small case.

#### Which books move, and in which order

When the left stack is empty, the next book to leave from the left is the leftmost book of the whole row. In the right stack it sits at the **bottom**, because the right stack has the rightmost book on top. So the books to move are the **bottom** part of the right stack. Moving the top part instead would give the left stack books from the middle of the row, and the next left removal would take the wrong book.

The order matters too. The bottom part, read from bottom to top, is the row from left to right: `a b c d`. The left stack needs the leftmost book on **top**, so we push them in reverse: `d`, `c`, `b`, `a`. Then `a` is on top and leaves first. The references do this with `reversed(moving)` in Python and a loop that counts down in the other languages.

#### Hand run from index 0

Let's run the first sample. Each stack is written bottom to top, as `book|running max`. Operations are numbered from 0.

```text
op 0  "2 5": right push 5           left []                right [5|5]
op 1  "1 8": left push 8            left [8|8]             right [5|5]
op 2  "2 3": right push 3           left [8|8]             right [5|5, 3|5]
op 3  "5":   max(8, 5) = 8                                                    answer 8
op 4  "3":   left pop 8             left []                right [5|5, 3|5]
op 5  "5":   left empty, right top max 5                                      answer 5
op 6  "3":   left empty: refill from right, m = 2, half = 1
             moving [5], staying [3]
             right rebuilt [3|3], left gets [5|5]; then left pop 5
                                    left []                right [3|3]
op 7  "5":   right top max 3                                                  answer 3
op 8  "1 7": left push 7            left [7|7]             right [3|3]
op 9  "1 2": left push 2            left [7|7, 2|7]        right [3|3]
op 10 "4":   right pop 3            left [7|7, 2|7]        right []
op 11 "4":   right empty: refill from left, m = 2, half = 1
             left from bottom: 7, 2; moving [7], staying [2]
             left rebuilt [2|2], right gets [7|7]; then right pop 7
                                    left [2|2]             right []
op 12 "5":   left top max 2                                                   answer 2
```

The answers are `8, 5, 3, 2`, as expected. Look at op 6: if we had kept the right stack's old maxima, the `3` would still carry the running max `5` from the book that moved away, and op 7 would answer 5. That is exactly one of our wrong solutions.

#### Hand run on the second sample

```text
"5":    both empty                                    answer -1
"2 4", "2 4", "1 4":   left [4|4], right [4|4, 4|4]
"5":    max(4, 4) = 4                                 answer 4
"4":    right pop                left [4|4], right [4|4]
"4":    right pop                left [4|4], right []
"5":    left top max 4                                answer 4
"3":    left pop                 both empty
"5":    both empty                                    answer -1
```

Ties need no special care: the running maximum of equal books is just that thickness. And no refill happened here at all, because every removal found books on its own side. Refills are rare in ordinary use; they matter only for the patterns that would otherwise be slow.

#### The question is the easy part

With the stacks in shape, a question is two looks and a comparison. Each stack's top stores the maximum of that whole stack, because the running maximum is measured from the bottom up to the top. Every book on the trolley is in exactly one of the two stacks, so the bigger of the two top maxima is the thickest book on the trolley. An empty stack has no top, so we simply skip it; if both are empty we print `-1`. Nothing is scanned, nothing is changed, and a question costs `O(1)` even in the worst case, not only on average. All the cleverness of the solution is in keeping the stacks ready for this cheap look.

#### How the tests were built

Random operations rarely make the slow ideas slow, so the generator has special shapes. **seesaw** puts half the operations' worth of books on the right and then alternates removals left and right, with a question now and then: that is the pattern that breaks "move everything". **tall** puts `5 · 10^4` books on and then asks `5 · 10^4` questions: that breaks scanning. **falling** puts books on the right from thickest to thinnest and then takes them off the left with a question after each removal, so the answer changes every time, which catches a maximum that never goes down. **tiny** uses thicknesses 1 to 3, so ties are everywhere.

#### Wrong turns worth seeing

**Wrong turn 1: one maximum variable.** `best = max(best, x)` on every push is right for a pile that only grows. Here books leave, and when the thickest one leaves the variable is stale. **Lesson: a maximum that must go down needs a structure, not a variable.**

**Wrong turn 2: stale running maxima after a split.** The running maxima of a stack are measured from its bottom. A split removes the bottom part, so every stored maximum above it may count books that are gone. Slicing the max array together with the values keeps exactly those wrong numbers. **Lesson: when the bottom of a stack changes, everything stored "from the bottom" must be rebuilt.**

**Wrong turn 3: moving everything.** Correct, and `O(q^2)` on a see-saw of removals. **Lesson: an amortized bound belongs to a pattern of use. Change the pattern (a deque instead of a queue) and check the bound again.**

**Wrong turn 4: scanning at each question.** Correct, and `O(q^2)` when the trolley is full and questions are many. **Lesson: if an answer is asked often, keep it ready.**

#### Checking against the brute force

A structure with a refill rule is easy to get almost right, and "almost right" here means a wrong book leaves the trolley once in a thousand operations. So before trusting it, we ran the two-stack solution and the scanning brute force side by side on many small random tests of every generator shape, with thicknesses from 1 to 20 so that the answer changes often, and compared every answer. The bugs this catches are the ones in our wrong solutions: stale maxima after a split, a split that moves the top half instead of the bottom half, and an empty stack read in a question. A good habit for any data structure problem: write the slow, obvious version first, keep it, and use it to test the fast one.

#### Hearing the signals

- "Put on and taken off at both ends": a **deque**.
- "The thickest right now", while books come and go: a running maximum that must be able to **go down**. A stack with running maxima can do that at one end.
- "Both ends" plus "running maximum": **two such stacks**, one per end, the same move as building a queue from two stacks.
- "Moving books across can be expensive": run the **cost check** on the worst pattern, and if it fails, use the **potential argument** to design a cheaper move. Halving is the classic answer.

A monotonic deque, the tool for sliding window maximum, does not fit here. It works when new items arrive at one end and old ones leave at the other. Here new books also arrive at the left, and a monotonic deque has no way to keep its order when an item is pushed at the "old" end.

> **Note:** A segment tree over positions also solves this problem: give the first book position 0, books on the left get positions -1, -2, ..., books on the right get 1, 2, .... The trolley is always one range of positions, and the thickest book is a range maximum. That is `O(log q)` per operation and needs a tree of `2q + 1` positions. It is a fine answer in a contest; the two stacks are the tool of this module, and they are `O(1)` amortized.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the left stack have the leftmost book on top, and the right stack the rightmost? Yes.
- Does every push store `max(previous top max, x)`? Yes.
- Is a refill done only when the side we pop from is empty? Yes.
- Does a refill move `⌈m / 2⌉` books, at least one, from the bottom of the other stack? Yes.
- Are the running maxima of **both** stacks rebuilt after a refill? Yes.
- Does a question take the bigger of the two top maxima, ignoring an empty stack, and print `-1` if both are empty? Yes.

[[code-tabs]]

In C++ and Java each side is a small `Side` structure with two arrays, the thicknesses and the running maxima, and the same `refill(src, dst)` serves both directions. Java uses plain `int` arrays with a size counter, so no `Integer` objects are made for `10^5` books.

## Testing / Reflection

Let's watch the code on the first sample. We see each refill, when one side was empty and half of the other side moved across, and each question, which reads the two running maxima on the tops.

[[visual:trolley-dry-run]]

### What is the time complexity?

Every operation is `O(1)` except a refill, which is `O(m)`. By the potential argument the refills are paid for by the operations before them, so the time complexity is `O(q)` in total, `O(1)` amortized per operation. Moving everything is `O(q^2)` on the see-saw, and scanning is `O(q^2)` with many questions.

### What is the space complexity?

`O(q)`: two stacks of thicknesses and two of running maxima.

### Interesting observations

- The same two-stack idea gives a queue, a deque, a queue with maximum and a deque with maximum. Only the refill rule changes: "move everything" for a queue, "move half" for a deque.
- Running maxima work for any operation that can be combined from the bottom up: maximum, minimum, gcd, sum. They do not need to be undone; a pop just forgets the top entry.
- The refill also fixes the order: the bottom of one stack becomes the top of the other, so the book at the empty end really comes out first.
- The potential `|size(left) - size(right)|` is a good way to think about many "rebalance when empty" structures.
- A refill never changes the row, only how the row is stored. That is why a question right after a refill gives the same answer as right before it, and why an undo never needs to undo a refill.

### Common mistakes

- One maximum variable that never goes down.
- Forgetting to rebuild the running maxima of the stack that gave books away.
- `len // 2` books moved, which is 0 for a single book.
- Moving the whole stack, which is fine for a queue and too slow for a deque.
- Reading the top of an empty stack in a question.
- Forgetting `-1` for an empty trolley.
- Testing only with removals at one end, so the refill in the other direction is never run.

### Edge cases our tests check

A question on an empty trolley; one book on and off; all books put on at one end and taken off at the other, so that a split is needed; the thickest book leaving first, again and again; removals that switch sides; equal thicknesses; a trolley that empties and fills again; `10^5` operations with mostly questions; and the see-saw of removals that makes "move everything" too slow.

### Interview follow-ups

- "Also answer 'thinnest book'." Store running minima as well; the refill rebuilds both.
- "Answer 'how many books are thicker than `t`'." Running maxima cannot do that. A Fenwick tree over thicknesses, updated on every push and pop, can, in `O(log V)`.
- "Books can be inserted in the middle too." Then the row is not a deque any more. A balanced tree keyed by position, or a skip list, is needed.
- "Undo the last operation." Keep a stack of operations; undoing a push is a pop at the same end, and undoing a pop is a push of the saved book. A refill does not need undoing, because it does not change the row.
- "Many trolleys, and books move from the end of one trolley to the end of another." Each trolley is its own pair of stacks; a move is a pop on one and a push on another, both `O(1)` amortized.
- "Prove that moving a third instead of a half also works." Any constant fraction keeps `D` small after the move, so the same potential argument gives `O(1)` amortized; only the constant changes.

**Reflection: this problem joined two ideas of the revision. Stacks with running maxima answer the question in `O(1)`, two of them make a deque, and the amortized analysis showed why "move half" keeps every operation `O(1)` on average where the queue's "move everything" would cost `O(q^2)`.**
