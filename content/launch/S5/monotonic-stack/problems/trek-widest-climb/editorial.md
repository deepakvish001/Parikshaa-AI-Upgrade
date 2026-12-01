## Problem

**Given altitudes `a[1..n]` of checkpoints in walking order, find the largest `j − i` over pairs `i < j` with `a[i] ≤ a[j]`. Print 0 if there is no such pair. A trek can have `10^5` checkpoints.**

```text
Input              Output
1                  5
7
7 3 9 4 2 5 3
```

Checkpoints 2 and 7 both have altitude 3. The end is not higher, but it is at least as high, so they make a climb of width `7 − 2 = 5`, the widest one.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For pair problems the questions that shape everything are "must the pair be in order?", "is the comparison strict?" and "what do we print if no pair exists?". Each one changes a line of the final code.

Let's break the statement into its **key parts**:

- A climb is a **pair** of checkpoints, the start `i` **before** the end `j`.
- The condition is **`a[i] ≤ a[j]`**: an end at the same height counts. This is the tie rule, and it matters.
- What happens **between** `i` and `j` does not matter. A climb can dip into a valley and come back up.
- We want the **widest** climb, the largest `j − i`, not the highest one.
- **No climb** means print 0. A single checkpoint, or a trek that strictly falls all the way, has none.

Before any logic, let's write the shape of the function we will fill in:

```python
def widest_climb(a):
    # a: altitudes in walking order
    # return: the largest j - i with i < j and a[i] <= a[j], or 0
    ...
```

We don't know the inside yet. But the input is one list, the output is one number, and the size, `10^5` checkpoints, rules out looking at all `5 · 10^9` pairs.

### Questions about the input

- How many treks? **Up to `10^4`**, with **at most `10^5`** checkpoints in all.
- Can a trek have one checkpoint? **Yes.** Then there is no pair: print 0.
- What are the altitudes? **Integers from 1 to `10^6`.** Only their order matters.
- Can altitudes repeat? **Yes**, and equal altitudes make a climb.
- Is the trek sorted? **No.** It goes up and down freely.

> **Note:** The questions are short, but each answer can change the solution. "Does an equal end count?" decides whether our loop says `<=` or `<`. Ask it every time a problem compares two values.

### Questions about the method

- May we check all pairs? **Correct, but `n(n − 1) / 2` pairs**, about `5 · 10^9` for `10^5` checkpoints. Too slow.
- Is the "next higher checkpoint" from the lesson the answer? **No**, and we will see why: we want the farthest end, not the nearest one.
- Can we sort the altitudes? **Not directly**, because the widths depend on the positions. Sorting can still help if we keep the positions; we will meet that idea as a "better" method.

### Questions about the order of work

- Must the start come before the end? **Yes**, `i < j`. A pair read backwards is a different pair, and `a[j] ≤ a[i]` would be a descent, not a climb.
- Can we look at the trek from both ends? **Yes.** Nothing stops us from walking the checkpoints once from the left and once from the right. That freedom is what the fast method uses.

### Questions about the output

- What is the smallest answer? **0**, when no climb exists.
- What is the largest answer? **`n − 1`**, when the first checkpoint is not higher than the last one. For `10^5` checkpoints that is `99999`, which fits in an `int`.
- One number per trek, in the input order.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
a = 3 3
pair (1, 2): 3 <= 3, width 1
answer 1
```

**Why this example?** The smallest climb, and it uses the tie rule. A solution with `<` instead of `<=` prints 0 here.

```text
a = 5 4 3 2
every pair goes down
answer 0
```

**Why this example?** It has no answer at all. It is also the worst case for a slow search: every pair has to be checked, and none of them works.

```text
a = 9 8 7 6 5 9
pair (1, 6): 9 <= 9, width 5
answer 5
```

**Why this example?** The answer uses the very first and the very last checkpoint, which have the same altitude, with lower points between. A method that only looks at nearby higher checkpoints would never see it.

```text
a = 7 3 9 4 2 5 3
candidates: (1, 3) width 2, (2, 7) width 5, (5, 6) width 1, (5, 7) width 2 ...
answer 5
```

**Why this example?** It is the first sample. The best start is not the first checkpoint and not the lowest one (the lowest is 2, at checkpoint 5). It is the 3 at checkpoint 2, matched with the equal 3 at the end.

Let's write down what we notice:

- For a fixed start `i`, the best end is the **last** checkpoint `j > i` with `a[j] ≥ a[i]`. Ends closer to `i` are worse.
- A start that is **higher** than some earlier checkpoint is never needed: the earlier, lower one makes a wider climb with any end that works for it.
- So the useful starts get **lower and lower** as we walk forward. That smells like a monotonic stack.

### Brute force

Check every pair:

```python
def widest_climb(a):
    best = 0
    for i in range(len(a)):
        for j in range(i + 1, len(a)):
            if a[i] <= a[j]:
                best = max(best, j - i)
    return best
```

This is **`O(n^2)`**. A natural speed-up: for each `i`, scan `j` from the far right and stop at the first end that works, or as soon as `j − i` cannot beat `best`. That helps on many random treks. But on a strictly falling trek, like `5 4 3 2`, no end ever works and `best` stays 0, so every pair is still checked. For `10^5` checkpoints that is about `5 · 10^9` checks, and our anti tests are exactly such treks.

What could be faster? Let's go through the usual boxes:

- `O(n log n)` with **sorting**: sort the checkpoints by altitude, keeping their positions. Walk them from low to high and remember the smallest position seen so far. When we reach a checkpoint at position `j`, every checkpoint seen before is not higher, so the best start for it is the smallest position seen so far. This is correct, if equal altitudes are sorted by position. It is a real **better** method. On the sample, sorted by altitude and then by position, the checkpoints come as `2@4, 3@1, 3@6, 4@3, 5@5, 7@0, 9@2`. The smallest position seen goes 4, 1, 1, 1, 1, 0, 0, and the widths `position − smallest` are 0, 0, 5, 2, 4, 0, 2. The best is 5. Correct, in `O(n log n)` because of the sort.
- `O(n)` with a **stack**: one or two walks over the trek, each checkpoint pushed and popped once. Our observation "useful starts get lower and lower" points here.

> **Note:** Don't decide yet which observation will be useful; list them all. Here both the sorting idea and the stack idea work. The stack wins by a log factor and needs no sort, which is why it is the method of this chapter.

**Wrong turn.** The lesson taught "next greater element". Why not take, for each start `i`, its **next** checkpoint with `a[j] ≥ a[i]`, and the widest of those? On `7 3 9 4 2 5 3` the next end at least as high as the 3 at checkpoint 2 is the 9 right after it: width 1. The real best partner is the 3 at the very end, width 5. The next greater element finds the **nearest** end, and we want the **farthest**. On this trek that wrong idea prints 2. **Lesson: "next greater" answers "how soon?", not "how far?". When a problem asks for the farthest partner, think about which starts can matter and walk the ends from the other side.**

### Optimal

Two ideas, one for the starts and one for the ends.

**Idea 1: only falling starts matter.** Take a start `i`. If some earlier checkpoint `k < i` has `a[k] ≤ a[i]`, then `i` is useless as a start: any end `j` that works for `i` (`a[i] ≤ a[j]`) also works for `k` (`a[k] ≤ a[i] ≤ a[j]`), and `j − k > j − i`. So the only starts worth keeping are checkpoints that are **strictly lower than every checkpoint before them**. Walking from the left, we push `i` if it is lower than the last pushed start. The pushed values strictly fall from bottom to top.

On `7 3 9 4 2 5 3` that gives the starts at positions 1, 2 and 5 (0-based 0, 1, 4), with altitudes 7, 3, 2. Here is the first walk step by step:

```text
i  a[i]  lower than the last start?   stack after
0  7     stack empty, push            0(7)
1  3     3 < 7, push                  0(7) 1(3)
2  9     9 < 3? no                    0(7) 1(3)
3  4     4 < 3? no                    0(7) 1(3)
4  2     2 < 3, push                  0(7) 1(3) 4(2)
5  5     5 < 2? no                    0(7) 1(3) 4(2)
6  3     3 < 2? no                    0(7) 1(3) 4(2)
```

Checkpoints 2, 3, 5 and 6 (0-based) are dropped as starts. Each of them has an earlier checkpoint that is not higher: the 9 has the 7 and the 3 before it, the 4 has the 3, the 5 has the 3 and the 2, and the last 3 has the 3 at index 1 and the 2. Any climb they could start, an earlier start does better.

**Idea 2: try the ends from the right.** Now walk `j` from the last checkpoint to the first. Look at the top of the stack, the lowest start, which is also the latest one pushed. If `a[top] ≤ a[j]`, then `j` is the **farthest** end for this start (every end to the right of `j` was tried earlier and failed for it, or we would have popped it then). So record `j − top`, and **pop** the start: no later end, further to the left, can give it a wider climb. Keep popping while the new top also fits under `a[j]`. When the top is higher than `a[j]`, stop and move to the next `j`.

Why may we stop at the first top that is too high? The starts below it on the stack are even higher (values strictly fall towards the top), so they do not fit under `a[j]` either.

Why is popping safe? A start leaves the stack only when it has found its farthest end. Every end that comes later is closer to it, so it could only give a narrower climb.

Here is the second walk on `7 3 9 4 2 5 3` (0-based indices; the stack holds indices with their altitudes):

```text
j  a[j]  stack before          pops (width)                 best
6  3     0(7) 1(3) 4(2)        4: 6-4 = 2, 1: 6-1 = 5        5
5  5     0(7)                  -                            5
4  2     0(7)                  -                            5
3  4     0(7)                  -                            5
2  9     0(7)                  0: 2-0 = 2                   5
1  3     empty                 -                            5
0  7     empty                 -                            5
answer 5
```

At `j = 6`, altitude 3: the top start has altitude 2, fine, width 2, pop. The next start has altitude 3: `3 <= 3`, fine, width 5, pop. The next has 7, too high, stop. With `<` instead of `<=` the walk would stop at the 3 and never record width 5. Then the 3 at index 1 would wait for an end strictly higher, find the 5 at index 5, and get only width 4. **The comparison must be `<=`, exactly as the statement says "at least as high".**

The walk can also stop early: once the stack is empty, nothing is left to pop, so the rest of the loop does nothing. Our code keeps the loop simple and lets it run; it costs only `O(n)`.

Let's also run the second sample's last trek, `1 9 9 9 2`, to see a pop at the very first end. The first walk keeps only index 0 (altitude 1): every later checkpoint is higher than 1. The second walk starts at `j = 4`, altitude 2. The top start has altitude 1, and `1 <= 2`, so width `4 − 0 = 4` is recorded and the stack is empty. The answer is 4, the whole trek. The three 9s in the middle never matter: a climb only looks at its two ends.

Now let's prove the second idea carefully, because it is the step that makes the method fast. Take any start `s` on the stack and let `f` be its **farthest** good end, the largest `j > s` with `a[s] ≤ a[j]`. We must show that the walk pops `s` exactly at `j = f`, not earlier and not later.

- **Not earlier.** Every `j > f` has `a[j] < a[s]`, by the choice of `f`. So while `j > f`, the condition `a[s] <= a[j]` is false for `s`. Could `s` be popped while it is not on top? No, a stack only pops its top.
- **Not later.** When `j = f`, is `s` on the top? Every start above `s` on the stack is lower than `s` (the values fall towards the top). If such a start `u` is still there at `j = f`, then `a[u] < a[s] ≤ a[f]`, so `u` fits under `a[f]` and is popped first, in the same `while` loop. So by the time the loop reaches `s`, everything above it has gone, and `s` is popped with width `f − s`.

So every useful start is paired with its farthest end, and the best of those pairs is the answer.

**A second wrong turn.** What if we walk the ends from the **left** instead, with the same stack? The very first end, `j = 0` with altitude 7, already fits over all three starts, so it pops them all, with widths 0 or below. When the far end at `j = 6` arrives, the stack is empty, and the answer comes out as 0 instead of 5. The pop is safe only when every later end is closer, and that is true only if the ends come from the right. **Lesson: popping means "this element is finished". Make sure the order of the walk really finishes it.**

Pseudocode:

```text
stack = empty
for i in 0 .. n - 1:
    if stack empty or a[i] < a[top]:
        push i                       # a new, strictly lower start
best = 0
for j in n - 1 down to 0:
    while stack not empty and a[top] <= a[j]:
        best = max(best, j - top)
        pop
return best
```

Every index is pushed at most once and popped at most once, so the whole thing is **`O(n)`**.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Does the first walk push only **strictly** lower checkpoints (`a[i] < a[top]`)? Yes. Pushing an equal one would be harmless but useless: the earlier equal start is always better.
- Does the second walk go from `n − 1` down to 0? Yes.
- Does the pop condition use `<=`? Yes, an equal end counts.
- Is the width `j − top`, the end minus the start? Yes. It can be 0 or negative only for pops that happen after `j` has reached or passed a start, and such widths never beat `best`, which starts at 0. Every start is popped at its farthest end first, as the proof showed, so no real climb is lost.
- Does `best` start at 0, so that "no climb" prints 0? Yes.
- Is a new stack made for every trek? Yes, each call builds its own.

[[code-tabs]]

The code is two short loops. The work was the two ideas: which starts matter, and why the ends must come from the right.

> **Note:** In C and Java the stack is a plain `int[]` of size `n` with a `top` index, as in the lesson. In Python and JavaScript a list with `append` and `pop` does the same.

## Testing / Reflection

Let's watch the code on the first sample: the starts that go on the stack, then every pop with the best width so far.

[[visual:widest-climb-dry-run]]

### What is the time complexity?

The first walk is `n` steps. In the second walk the inner `while` loop pops, and every index is popped at most once, so all the pops together are at most `n`. The time complexity is **`O(n)`** per trek, `O(10^5)` for the whole input.

```text
method                         strictly falling trek of 10^5 points
all pairs                      about 5 * 10^9 checks
scan ends from the right       about 5 * 10^9 checks (no end ever works)
sort by altitude               about 2 * 10^6 steps
stack of starts                about 2 * 10^5 steps
```

### What is the space complexity?

`O(n)`: the stack can hold every checkpoint, for example on a strictly falling trek, where every checkpoint is a new lowest start.

### Interesting observations

- The starts on the stack are exactly the **prefix minima**, the "new lowest so far" checkpoints. We did not need a fancy rule to find them; a single comparison with the last pushed start does it.
- There is a mirror version: the useful **ends** are the suffix maxima, the "new highest from the right" checkpoints. With an array of suffix maxima and two pointers, one moving over starts and one over ends, the same answer comes out in `O(n)`. Both versions use the same idea: throw away every candidate that is dominated by a better one. In detail: let `pmin[i]` be the smallest altitude among checkpoints `0..i` and `smax[j]` the largest among `j..n − 1`. Start with `i = j = 0`. While both are inside the trek: if `pmin[i] <= smax[j]`, some start at or before `i` and some end at or after `j` make a climb, so record `j − i` and move `j` forward; otherwise move `i` forward. Each pointer moves at most `n` times. It is the same answer as the stack, reached from the "both arrays" side.
- On a strictly falling trek the stack holds everything and nothing is ever popped. The answer 0 then comes from `best` never changing, not from a special case.
- If the first checkpoint is not higher than the last one, the answer is immediately `n − 1`. The algorithm finds it too, at `j = n − 1`, when it pops the bottom of the stack.
- This is a two-pass stack: the first pass builds candidates, the second pass consumes them from the other side. Many "farthest pair" problems have this shape.
- The first walk never pops. It only decides whether to push, so the stack it builds is simply the list of "new lowest so far" positions. All the popping happens in the second walk, and each pop is a final answer for one start.

### Common mistakes

- Using `<` instead of `<=` when popping: `3 3` prints 0 instead of 1, and the sample prints 4 instead of 5.
- Taking the next greater-or-equal element of each start instead of the farthest one: the sample prints 2 instead of 5.
- Walking the ends from the left with the same pops: starts are popped by a near end and are gone when the far end comes.
- Pushing every checkpoint as a start (no prefix-minimum filter) and then popping from the right: a high start sits on top and blocks the lower starts below it, so their climbs are missed.
- Checking all pairs, or scanning from the right for each start: correct, but `O(n^2)` on a falling trek.
- Printing `-1` or nothing when there is no climb. The statement asks for 0.
- Printing `j − i + 1`, the number of checkpoints in the climb, instead of `j − i`, the number of steps. On `3 3` that prints 2 instead of 1. Read the definition of width once more before you print.

How sure can we be? A **stress test**: thousands of random treks of up to 10 checkpoints with altitudes from 1 to 3 (to get many equal altitudes), comparing the stack with the double loop. The `<` bug fails within the first few treks. Add treks that strictly fall, to check the 0 case.

> **Note:** A good habit from the science of learning: after you solve a problem, try to solve it a second way, as we did with sorting and with two pointers. Seeing the same answer from two sides makes the idea stick much better than reading one solution twice.

### Edge cases our tests check

One checkpoint, two equal checkpoints, two falling checkpoints, all equal altitudes (answer `n − 1`), strictly falling (0), rising, the last point equal to the first, equal ends far apart with lower points between, repeated peaks, a valley, a best start that is not the lowest point, a best pair that is short because the last point is low, the altitudes 1 and `10^6`, `10^4` short treks, and falling treks of `10^5` checkpoints where a pair-by-pair search runs out of time.

### Interview follow-ups

- "The end must be strictly higher." Change the pop to `a[top] < a[j]`. The starts stay the same: an earlier equal start still dominates a later one.
- "Return the pair, not only the width." Store `top` and `j` whenever `best` improves. If several pairs share the best width, the walk finds them in a fixed order; decide which one the question wants (for example the leftmost start) and compare with that rule.
- "Answer for many treks that differ only in one checkpoint." Rebuilding the stack costs `O(n)` per change; for many changes you would need a structure that answers "the farthest index to the right with value at least `x`", which comes in later chapters.
- "The widest pair with `a[i] ≥ a[j]` instead (a descent)." Mirror every comparison: starts are prefix maxima, and the pop condition is `a[top] >= a[j]`.
- "Count all climbs, not only the widest." That is a different question: it counts pairs `i < j` with `a[i] ≤ a[j]`, the opposite of inversions, and merge sort from an earlier chapter answers it in `O(n log n)`.
- "For every checkpoint `i`, how wide is the widest climb that **starts** at `i`?" Build `smax[j]`, the highest altitude from `j` to the end. It never goes up as `j` grows, so the farthest `j` with `smax[j] >= a[i]` can be found by binary search, and that `j` itself has `a[j] >= a[i]`. If it is not to the right of `i`, the answer for `i` is 0. That is `O(n log n)` for all starts.
- "Use the sorting method instead." Sort pairs `(a[i], i)`, walk them in order, keep the smallest index seen, and take `i − smallest` at each step. Equal altitudes must come in order of index, which the pair sort does on its own. It is `O(n log n)`, a fine answer when you do not see the stack.

**Reflection links a new idea to an old one: the lesson's stack kept the elements still waiting for an answer, and here it keeps the starts that are still worth trying, lower and lower; walking the ends from the far side turns each pop into a final answer, because every later end is closer than the one that just matched.**
