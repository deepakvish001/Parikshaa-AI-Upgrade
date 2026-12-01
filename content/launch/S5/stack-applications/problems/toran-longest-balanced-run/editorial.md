## Problem

**A string has three kinds of brackets, `( ) [ ] { }`. Find the longest contiguous stretch that is balanced, and print its length and its start (from 1, the leftmost on ties), or `0 0` if there is none. Do it in one pass with a stack.**

```text
Input       Output
3           2 2
(()]        6 1
{[]}()      0 0
)(
```

In `(()]` only `()` at beads 2 and 3 is balanced. All of `{[]}()` is balanced. In `)(` nothing is.

## Understand The Problem

Let's not jump to code. "Is this string balanced?" is the first stack problem everyone learns. "What is the **longest balanced part** of this string?" sounds like a small change, but it needs one new idea: a stack of **indices** with a **wall** at the bottom.

> **Note:** In an interview, ask two things about bracket problems: "how many kinds?" and "contiguous or not?". With one kind, a counter is enough; with several kinds, you need a stack. Contiguous means a substring, not a subsequence: we may not skip beads.

Let's break the statement into its **key parts**:

- There are **three kinds**: `()`, `[]`, `{}`. A pair must be of the **same kind**.
- A stretch is **balanced** if every opener is closed later by its own kind, and pairs do not cross.
- We want the **longest** balanced **contiguous** stretch.
- We print its **length** and its **start**, counted **from 1**.
- On a tie we print the **leftmost** start.
- If nothing is balanced, we print **`0 0`**.

Before any logic, let's write the shape of the function we will fill in:

```cpp
pair<int, int> longestBalanced(const string& s) {
    // a stack of indices: a wall at the bottom, then the openers still waiting
    // one pass over s; at each closer that matches, measure the stretch that ends here
}
```

We don't know every line yet. But we know it is one pass, it keeps indices on a stack, and it returns two numbers.

### Questions about the input

- Can a string have only openers, like `(((`? **Yes**: the answer is `0 0`.
- Can it start with a closer? **Yes**, and that closer can never be in a balanced stretch.
- Is a single bead ever balanced? **No.** A balanced stretch has an even length, at least 2.
- How long can all strings be together? **200000 beads.**

### Questions about balance

- Is `([)]` balanced? **No.** The pairs cross: `)` meets `[` on top.
- Is `(]` balanced? **No.** The kinds differ.
- Is `()[]` balanced? **Yes.** Two balanced stretches side by side are balanced together.
- Is `([])` balanced? **Yes.** A balanced stretch inside a pair is balanced.

> **Note:** The last two answers are the two rules that build every balanced stretch: **joining** (`A` then `B`) and **wrapping** (`(` `A` `)`). Our method will grow stretches in exactly these two ways.

### What does "contiguous" rule out?

Take `(]()`. Contiguous means we cut the toran once on the left and once on the right and keep everything in between. We may not pull the `]` out of the middle and close the gap, the way we could if beads could be skipped. So `(]()` has only `()` at beads 3 and 4 as a balanced stretch, and the answer is `2 3`. Keeping this in mind stops us from "repairing" the string in our head: a bad bead is not removed, it **cuts**.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
(()]        ->  ( () ]          ->  2 2
```

**Why this example?** It has an opener that never closes (bead 1) and a closer of the wrong kind (bead 4). The answer is the small pair in the middle. Both "bad" beads must be outside the answer.

```text
{[]}()      ->  {[]} + ()       ->  6 1
```

**Why this example?** A balanced stretch `{[]}` is followed by another, `()`. When the `)` arrives, the answer must jump from 4 to 6: the two stretches **join**. A method that only looks at the matching pair would say 2.

```text
()][{}      ->  () ] [ {}       ->  2 1
```

**Why this example?** Two stretches of length 2. The rule says the leftmost wins, so the answer starts at bead 1, not bead 5.

We will use the first sample for the hand run: it has an inner pair, a wrong-kind closer, joining, and a string with no balanced stretch.

Some observations:

- A closer can only pair with the **nearest opener that is still open**. That is the top of a stack of open beads.
- If that nearest opener has the wrong kind, the closer is **hopeless**: no balanced stretch can contain it. Then also no balanced stretch can **cross** it.
- A closer with no open bead at all is hopeless for the same reason.
- So hopeless closers cut the string into independent pieces. Inside a piece, every closer matches.
- When a closer matches, the balanced stretch that ends there starts right after the **last bead that is still open or hopeless**. If we keep **indices** on the stack, that bead's index is the new top after the pop.

### Brute force

The most direct idea checks every start. From start `a`, walk right with a fresh stack. Each time the stack becomes empty, `s[a..b]` is balanced; keep the longest. Stop at the first hopeless closer.

```python
for a in range(n):
    st = []
    for b in range(a, n):
        if s[b] is an opener: push it
        elif it matches the top: pop; if st is empty: s[a..b] is balanced
        else: break
```

It is correct, and it is `O(n^2)`. On a string like `()()()...()` with 200000 beads, no start ever breaks early: every start walks to the end. That is about `2 · 10^10` steps. Even simpler, checking every substring separately is `O(n^3)`; our brute solution does that, only on small tests.

The waste is clear: the walk from start `a` and the walk from start `a + 1` match almost the same pairs. We want to match every pair **once**.

### Optimal

Keep a stack of **indices**. At the bottom of the stack there is always one **wall**: the index of the last hopeless bead, or `-1` at the start. Above the wall are the indices of openers that are still waiting for their closer.

Walk `i` from left to right:

- **Opener:** push `i`.
- **Closer that matches the opener on top** (the stack has more than the wall, and `s[top]` is the opener of `s[i]`'s kind): pop. Now the new top is the last bead before this stretch that is still open, or the wall. Everything after it, up to `i`, is balanced. So the length is `i - top`. If it is **strictly** longer than the best so far, record it, with start `top + 1` (0-based), which is `top + 2` counted from 1.
- **Any other closer** (no opener above the wall, or the wrong kind on top): it is hopeless. Throw the whole stack away and make `i` the new wall: `stack = [i]`.

At the end, the best length and start are the answer, or `0 0` if nothing matched.

Here is the core in Python:

```python
stack = [-1]
best, start = 0, 0
for i in range(len(s)):
    c = s[i]
    if c in OPENERS:
        stack.append(i)
    elif len(stack) > 1 and s[stack[-1]] == OPEN_OF[c]:
        stack.pop()
        length = i - stack[-1]
        if length > best:
            best = length
            start = stack[-1] + 2
    else:
        stack = [i]
```

Here `OPENERS` is the string of the three opening shapes, and `OPEN_OF` maps each closer to the opener of its kind.

Why can we throw away the openers below a hopeless closer? Because no balanced stretch can cross the hopeless closer. Those openers would need a closer to their right, and any such stretch would contain the hopeless bead. So they can never be closed inside a balanced stretch, and they no longer matter.

Why does the "length" step handle **joining** for free? Look at `{[]}()`. After `{[]}` closes, the stack is back to just the wall `-1`. Then `(` is pushed and `)` pops it, and the new top is the wall `-1` again, so the length is `5 - (-1) = 6`. We never had to "remember" that `{[]}` was balanced: the wall stayed where it was, and the measure from the wall covers both pieces.

Let's run it by hand on the first sample. The stack is drawn bottom to top.

Line 1, `(()]`:

```text
i  bead  action                                  stack        best start
0  (     opener: push 0                          [-1, 0]
1  (     opener: push 1                          [-1, 0, 1]
2  )     matches s[1]: pop; length = 2 - 0 = 2   [-1, 0]      2    2
3  ]     top s[0] is '(' : wrong kind, wall      [3]          2    2
answer 2 2
```

Line 2, `{[]}()`:

```text
i  bead  action                                  stack        best start
0  {     push 0                                  [-1, 0]
1  [     push 1                                  [-1, 0, 1]
2  ]     matches: pop; length = 2 - 0 = 2        [-1, 0]      2    2
3  }     matches: pop; length = 3 - (-1) = 4     [-1]         4    1
4  (     push 4                                  [-1, 4]
5  )     matches: pop; length = 5 - (-1) = 6     [-1]         6    1
answer 6 1
```

Line 3, `)(`:

```text
i  bead  action                                  stack        best start
0  )     nothing above the wall: new wall        [0]
1  (     push 1                                  [0, 1]
answer 0 0
```

Twelve steps, and the output `2 2`, `6 1`, `0 0` is the expected one. Look at the start in line 2: it moves from 2 to 1 when the outer `}` closes, because the stretch grew to the **left** by wrapping. The start is always "one after the top", so it follows the stack automatically.

> **Note:** The wall is what makes the formula `i - top` always work. Without it, after `{[]}` the stack would be empty and `top` would not exist. With the wall `-1` at the bottom, "the index just before the stretch" always exists, and after a hopeless closer the wall moves to that closer.

**Why is it correct?** Claim: after each step, the stack is `[wall, o1, o2, ..., ok]`, where `wall` is the last hopeless bead (or `-1`), the `o`s are the indices of the openers after the wall that are still open, in order, and every stretch between two neighbours on the stack, and after the last one up to `i`, is balanced. An opener keeps this true: the stretch after it is empty. A matching closer closes `ok`; the beads between `o(k-1)` and `i` are then `balanced + ( + balanced + )`, and also the stretch just closed joins the balanced stretch before it, so the whole stretch after the new top is balanced. A hopeless closer cannot be inside any balanced stretch, so it becomes the wall. Now, any balanced stretch `s[a..i]` that ends at `i` must start right after some index on the stack (otherwise it would cut an open pair or contain a hopeless bead), and the longest one starts right after the top. So at each matching closer we measure exactly the longest balanced stretch ending there, and the best over all `i` is the answer.

**Why leftmost with a strict `>`?** Two stretches of the same length end at different beads. The leftmost one also **ends** earlier, so our pass measures it first. With `>`, a later stretch of the same length does not replace it. With `>=`, the last one would win.

### Another `O(n)` way: an array of answers

There is a second linear method that is worth knowing, because it shows the same "join and wrap" idea from a different side. Let `end[i]` be the length of the longest balanced stretch that **ends** at bead `i` (0 if none). For an opener, `end[i] = 0`. For a closer, the stretch ending at `i - 1` has length `end[i - 1]`, so the bead just before it is `j = i - 1 - end[i - 1]`. If `j ≥ 0` and `s[j]` is the opener of `s[i]`'s kind, then `s[j..i]` wraps a balanced stretch, and it can also join the balanced stretch that ends at `j - 1`:

```text
end[i] = end[i - 1] + 2 + end[j - 1]     (when s[j] matches s[i]; end[-1] counts as 0)
end[i] = 0                               (otherwise)
```

For `{[]}()` this gives `end = [0, 0, 2, 4, 0, 6]`, the same lengths our stack measured. Both methods are `O(n)`. The stack version is closer to the lesson, and its wall makes the "hopeless closer" rule visible; the array version needs no stack but is easier to get wrong at the indices `j` and `j - 1`. Pick the one you can explain best.

#### A wrong turn: one counter for all kinds

With one kind of bracket, a neat trick needs no stack at all: walk left to right with two counters `open` and `close`; when they are equal, `2 · close` is a balanced stretch; when `close > open`, reset both. Then do the same from right to left. It is `O(n)` and uses no memory. With three kinds it breaks, because it never compares kinds:

```text
(]      open = 1, close = 1: "balanced", length 2      (correct: 0 0)
([)]    open = 2, close = 2: "balanced", length 4      (correct: 0 0)
```

**Lesson: counters remember how many, a stack remembers which. As soon as the kind matters, you need the stack.**

#### A wrong turn: skipping a wrong-kind closer

Some solutions treat a wrong-kind closer like noise: they do not pop, and they do not move the wall.

```text
(])     i=0 push 0; i=1 ']' wrong kind: skip; i=2 ')' matches s[0]: length 2 - (-1) = 3
```

The answer `3` is not even an even number, which is a good alarm. The `]` sits inside the measured stretch. **Lesson: a closer that cannot match must cut the string. It becomes the new wall, and every opener before it is forgotten.**

#### A wrong turn: `>=` on ties

With `if length >= best`, the string `()][{}` reports start 5, the rightmost stretch. The statement asks for the leftmost. **Lesson: when the statement names a tie rule, check which comparison gives it. Scanning left to right, the first one found is the leftmost, and `>` keeps it.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the stack start as `[-1]`, the wall? Yes.
- Does a closer check "more than the wall" **and** "the right kind on top" before popping? Yes.
- Is the length `i - top` measured **after** the pop? Yes.
- Is the start `top + 2` (from 1)? Yes.
- Does a hopeless closer replace the whole stack with `[i]`? Yes.
- Is the update `>`, not `>=`? Yes.
- Is `0 0` the answer when nothing matched? Yes: `best` and `start` start at 0.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: indices instead of characters, the wall, and what a hopeless closer means.

## Testing / Reflection

Let's watch the code on the first sample. Every opener, every match and every new wall is one frame. Watch the stack of indices and the length measured from its top.

[[visual:toran-balanced-dry-run]]

### What is the time complexity?

Each bead is pushed at most once and popped at most once. A reset throws away the whole stack at once, but every index it throws away was pushed once, so over the whole pass the resets cost at most `n` in total. The time complexity is `O(n)` per string, `O(N)` overall with `N ≤ 2 · 10^5`.

Compare this with the brute force on our anti test `()()()...()`: the start-by-start scan does about `2 · 10^10` steps, while the index stack does 200000 pushes and 200000 pops. The stack is small here too: it never holds more than the wall and one opener, because every opener is closed by the very next bead. On the deep tests it is the other way round: the stack becomes tall, but the work is still one push and one pop per pair.

### What is the space complexity?

The stack holds at most one index per bead: `O(n)`. For `((((...` it holds every index. Besides the stack we keep only `best`, `start` and the loop index, so the extra memory is exactly the stack and nothing else.

### Interesting observations

- The answer's start is always "one after an index that is on the stack". So the stack holds every possible start of a stretch that can still grow.
- A balanced stretch has even length. If your program ever prints an odd length, a closer was let through without cutting the string.
- The wall plays the role of the `-1` "virtual index before the string". Many index-stack problems use the same trick: a sentinel at the bottom so that "the previous index" always exists.
- Every balanced stretch splits into "blocks" at the points where the stack returns to the same height. The joining rule is exactly those blocks lined up, and the wrapping rule is one pair around a block. Our pass measures the joined blocks without ever storing them.
- The first sample's line `(()]` shows that an opener left waiting (bead 1) is not a wall. It stays on the stack, and stretches after it are measured from it. Only closers can be walls, because an opener can still be closed later, while a hopeless closer can never be fixed.
- The method never builds a substring and never compares two substrings. It works only with indices, which is why it is `O(n)`.

### Common mistakes

- One counter for all kinds: `(]` and `([)]` look balanced.
- Skipping a wrong-kind closer instead of making it a wall.
- Pushing characters instead of indices: then there is no way to measure the length.
- Forgetting the wall: popping the last opener leaves an empty stack, and `top` crashes or reads garbage.
- Measuring `i - top + 1` instead of `i - top`: off by one, because `top` is the bead **before** the stretch.
- Using `>=` and reporting the rightmost tie.
- Printing the start from 0 instead of from 1.

### Edge cases our tests check

One bead, one pair, two beads of different kinds, a closer before an opener, crossing pairs like `([)]`, a wrong-kind closer between a pair like `(])`, three kinds side by side, openers left waiting at the start, ties of length 2 and 8 on both sides of a wall, strings with nothing balanced, nested blocks joined together, strings of only `(` and `)` with a few other beads that break them, and long almost-balanced strings like `()()()...` where the start-by-start scan runs out of time.

### A longer hand run: a reset in the middle

The sample resets only at the end of a line. Here a reset cuts a string into two parts, and the longer part is on the right. String `([)]{[]}`:

```text
i  bead  action                                  stack       best start
0  (     push 0                                  [-1, 0]
1  [     push 1                                  [-1, 0, 1]
2  )     top s[1] is '[': wrong kind, wall       [2]
3  ]     nothing above the wall: new wall        [3]
4  {     push 4                                  [3, 4]
5  [     push 5                                  [3, 4, 5]
6  ]     matches: pop; length 6 - 4 = 2          [3, 4]      2    6
7  }     matches: pop; length 7 - 3 = 4          [3]         4    5
answer 4 5
```

After the two walls, the measure starts from index 3. The beads `(` and `[` at indices 0 and 1 were thrown away with the old stack, and nothing later can close them: any stretch that did would contain the walls.

### Why indices and not beads?

The lesson's checker pushed the beads themselves, because it only needed to compare kinds. Here we also need **distances**, and a bead does not know where it is. An index knows both: `s[index]` gives the kind, and `i - index` gives the distance. This is a pattern you will meet again in monotonic stack problems: push indices, and read the values through them. It costs nothing extra, and it keeps every option open.

### Testing it yourself: a stress test

Write a tiny generator that makes strings of 1 to 12 beads from all six shapes, run the reference and the `O(n^3)` brute force on thousands of them, and stop at the first difference. Short strings are enough: every mistake in this editorial shows up within 4 beads (`(])`, `(]`, `()()` with the tie rule). When the outputs differ, trace the short string by hand with the table of `i`, the stack, `best` and `start`, exactly as in the hand runs above. This habit, a brute force on small random inputs, catches most bugs in stack problems before any judge does.

### In each language

In C++, `st.assign(1, i)` replaces the whole vector with one wall in one call. In Java and C, the stack is a plain `int` array with a `top` counter, as the lesson built it; a reset is just `top = 0` and one push, so it costs `O(1)` and the old cells are simply overwritten later. In Python and JavaScript, `stack = [i]` makes a new list; the old one is thrown away. All five give the same `O(n)` total, because every index is pushed once.

### How the tests were built

The generator builds random balanced strings with an explicit stack (so it can make deep ones without recursion) and glues them together with single wrong beads. Other modes make pure noise, long rows of `()[]{}` pairs (the anti tests for the start-by-start scan), deep nests, balanced pieces with one closer swapped to another kind (to catch the one-counter and skip-mismatch mistakes), rows of equal-length pieces separated by walls (to catch `>=`), and strings of one kind broken by a few beads of other kinds.

### Check yourself

Find the answer for each string with the index stack. Write the stack after every bead.

```text
{()}[        ->  4 1
]()()        ->  4 2
(([]){})     ->  8 1
```

In the first, the final `[` is pushed and never closes. In the second, the `]` is a wall at index 0, and the measure from it grows to 4 when the second `)` arrives. In the third, `{}` joins `([])`, and then the outer `)` wraps them, so the start moves back to bead 1.

### A deep string, seen from the stack

Take `({[({[]})]}))`: six openers, six closers, and one extra `)` at the end. The six openers go on the stack one by one, on top of the wall `-1`:

```text
after the openers   [-1, 0, 1, 2, 3, 4, 5]
after ]             [-1, 0, 1, 2, 3, 4]       length 6 - 4 = 2
after }             [-1, 0, 1, 2, 3]          length 7 - 3 = 4
after )             [-1, 0, 1, 2]             length 8 - 2 = 6
after ]             [-1, 0, 1]                length 9 - 1 = 8
after }             [-1, 0]                   length 10 - 0 = 10
after )             [-1]                      length 11 - (-1) = 12
after the extra )   [12]                      a new wall
```

Each closer peels one layer, and the measured length grows by 2 each time, because the stretch wraps one more pair. The extra `)` finds only the wall and becomes the new wall. The answer is `12 1`. On our deep tests the stack grows to tens of thousands of indices in the same way; it is an array on the heap, so that is no problem.

### Why a reset is cheap overall

A reset throws away the whole stack, which can hold many indices. Is that not `O(n)` each time, and `O(n^2)` in total? No. Every index that a reset throws away was pushed exactly once, and once thrown away it never comes back. So all the resets together throw away at most `n` indices. This "each item is pushed once and removed once" argument is the standard way to show that a stack algorithm is linear, even when one step can remove many items. You will use it again for monotonic stacks.

### Interview follow-ups

- "Only one kind of bracket, and `O(1)` extra memory." Use the two-counter trick, left to right and right to left.
- "Count how many balanced stretches have the maximum length." Keep a counter: reset it to 1 when the length is strictly bigger, add 1 when it is equal.
- "Return the longest balanced subsequence, beads may be skipped." That is a different problem. With one kind, a greedy count works: match each closer with any earlier unmatched opener. With several kinds it needs dynamic programming over intervals. Ask for the exact rule first.
- "Answer for many substrings `s[l..r]`." Precompute the matching pairs with the same stack, then use a segment tree; a big step up.
- "Minimum beads to remove so the whole string is balanced." With one kind, the unmatched beads left at the end; with several kinds, it needs dynamic programming.

**Reflection links a new idea to an old one: the lesson's bracket checker pushed characters and asked "is the stack empty at the end?"; here the stack holds indices and asks "how far back is the top?" at every closer. The same pushes and pops, with one more piece of information, turn a yes-or-no check into a measurement.**
