## Problem

**Plates are put on a pile and taken off the top. After every command, print the weight of the heaviest plate on the pile, or `EMPTY` if the pile has no plates.**

```
Input:
9
+ 120
+ 300
+ 250
+ 450
-
-
-
-
-

Output:
120
300
300
450
300
300
120
EMPTY
EMPTY
```

The pile grows to 120, 300, 250 and 450 from the bottom. The heaviest is 120, then 300, then still 300, then 450. Taking off 450 brings 300 back as the heaviest. Taking off 250 changes nothing. Taking off 300 leaves only 120. The last 2 commands find the pile empty.

## Understand The Problem

This is a revision problem, so the statement does not name a container. Let's read it slowly and write down exactly what the program must do.

Break the statement into parts:

- **Only the top plate moves.** `+ w` puts a plate on top. `-` takes the top plate off. Nobody pulls a plate out of the middle.
- **`-` on an empty pile does nothing.** The line after it is `EMPTY`.
- **Every command prints 1 line.** So there are exactly `q` lines.
- **The answer is about the whole pile, not about the top plate.** The heaviest plate can be anywhere: at the bottom, in the middle or on top.
- **Equal weights are separate plates.** 2 plates of 500 grams are 2 plates. Taking 1 off leaves the other.

The shape of the solution, before we know it:

```
for each command: change the pile -> print the heaviest plate on it, or EMPTY
```

> **Note:** The order in which plates come and go matters more than the weights. "Last in, first out" is a stack. The question is not "which container holds the plates?" (a stack, clearly), but "what extra thing must the stack remember so the heaviest plate is always ready?"

### Questions about the input

- How many commands? **From 1 to 10^5.**
- How heavy is a plate? **From 1 to 10^6 grams.** We only compare weights and never add them, so a plain `int` is safe.
- Can the 1st command be `-`? **Yes.** The pile starts empty, and a `-` then prints `EMPTY`.

### Questions about the output

- How many lines? **Exactly `q`**, 1 per command.
- What is on a line? A weight that is on the pile right now, or the word `EMPTY`.

Now we know the task. Let's find the solution.

## Coming Up With The Solution

Let's work a few small cases by hand.

**Example 1:** the sample above → `120 300 300 450 300 300 120 EMPTY EMPTY`.

**Why this example?** The heaviest plate changes in both directions. It rises when 300 and 450 arrive, and it falls back when 450 leaves, to 300, which was the heaviest before 450 came. Then 250 leaves and nothing changes, because 250 was never the heaviest. A program that only remembers 1 number cannot know what to fall back to.

**Example 2:** `+ 500`, `+ 500`, `-`, `-` → `500 500 500 EMPTY`.

**Why this example?** The heaviest weight has 2 copies. Taking 1 plate of 500 off leaves the other, so the 3rd line is still 500. A program that deletes "the weight 500" instead of "1 plate of 500" thinks the pile has no 500 left.

**Example 3:** `-`, `+ 1000000`, `+ 1` → `EMPTY 1000000 1000000`.

**Why this example?** It starts with a `-` on an empty pile, which must not crash and must print `EMPTY`. It also uses the largest weight, 10^6, and a light plate on top of the heaviest one.

What did our hands do? When 450 left the pile, we did not look through the whole pile again. We simply remembered that, before 450 came, the heaviest was 300. In fact, for every height of the pile we "knew" the heaviest plate at that height. Going up the pile, the heaviest is 120, then 300, then 300, then 450. Taking plates off just walks back down that list.

Observations:

- The heaviest plate of the pile depends only on the plates on it, and the plates on it are always "the first few plates pushed and not yet popped".
- So when the pile goes back to an old height, the answer goes back to the old answer at that height.
- If each plate remembers "the heaviest from the bottom up to me", the answer for the whole pile is what the top plate remembers.

### Which tool and why

Let's compare the candidates by the operations we need: push on top, pop from the top, and read the heaviest, all up to 10^5 times.

| Tool | push | pop | heaviest |
|---|---|---|---|
| stack, scan for the heaviest | O(1) | O(1) | O(n) scan |
| stack + 1 variable | O(1) | O(1), but the variable goes stale | O(1), often wrong |
| stack + `multiset` (or `TreeMap` of counts) | O(log n) | O(log n) | O(1) or O(log n) |
| max-heap with lazy delete | O(log n) | O(log n) amortised | O(log n) amortised |
| stack of (weight, heaviest so far) | O(1) | O(1) | O(1) |

- **Scanning** is correct and slow: with 10^5 plates on the pile, 10^5 scans are about 5 · 10^9 steps.
- **1 variable** is fast but wrong. It can go up on a push, but on a pop it has no idea what the next heaviest is.
- **A `multiset`** next to the stack works. Push inserts the weight; pop erases 1 copy of the top weight; the largest element is the answer. It costs O(log n) per command, and it has a famous trap, which we meet below.
- **A max-heap** knows its largest, but it cannot delete "the plate that was on top" from the middle. You would need lazy deletion: remember which weights were popped and skip them when they reach the top of the heap. It works, but it is the most complicated choice.
- **A stack of pairs** is the simplest and the fastest. Each entry is (weight, heaviest from the bottom up to this plate). A push computes the new pair from the old top in O(1). A pop removes the pair, and the pair below already holds the right answer.

A heap is the first tool many people think of for "the maximum". Here it is the wrong reflex. The pile only changes at the top, so the stack already knows everything we need, if each entry carries 1 extra number.

> **Note:** When a container only changes at 1 end (a stack, or a queue built from 2 stacks), you can store a summary next to each entry: the maximum, the minimum or the sum "from the bottom up to here". The summary of the whole container is then the summary at the top, and a pop restores the old summary for free.

### Brute force

First something we are sure is correct. Keep the plates in a list. After every command, look at every plate and take the largest.

```
plates = empty list
for each command:
    "+ w": append w        "-": remove the last plate, if any
    print max(plates) if plates is not empty, else EMPTY
```

This is clearly correct, and our `brute` checks the small tests with it. But `max` walks the whole pile. With 10^5 pushes, the pile grows to 10^5 plates, and the scans add up to about 5 · 10^9 steps.

In C++ the scan is even worse. A `std::stack` has no way to look at anything but the top. To scan it, people copy the whole stack and pop the copy. That is an O(n) copy, with memory allocation, after every command. Our `wrong-scan-copy` does exactly this and runs far past its limit.

### Optimal

Each entry of the stack is a pair: the plate's weight, and the heaviest weight from the bottom of the pile up to this plate.

```
stack = empty
for each command:
    "+ w": best = w if stack is empty, else max(w, top.best); push (w, best)
    "-":   pop, if the stack is not empty
    print top.best if the stack is not empty, else EMPTY
```

Why is this correct? We keep 1 rule true after every command: "for every entry, `best` is the heaviest of the plates from the bottom up to that entry". A push keeps the rule: the plates up to the new entry are the old plates plus `w`, so their heaviest is `max(w, old top's best)`, or just `w` on an empty pile. A pop keeps the rule too, because it removes the top entry and does not touch the others, and the rule for each of them only talks about plates below it. With the rule true, the heaviest plate of the whole pile is the `best` of the top entry.

Every command is O(1): 1 comparison, 1 push or 1 pop, and 1 read of the top.

Let's check the plan on Example 1. The 4 pushes store the pairs (120, 120), (300, 300), (250, 300) and (450, 450), from the bottom up. Look at the 3rd pair: the plate weighs 250, but the heaviest up to it is still 300, and the pair says so. The 1st `-` removes (450, 450), and the new top is (250, 300), so the line is 300 at once, with no search. The 2nd `-` removes (250, 300), and the top (300, 300) also says 300. The 3rd `-` leaves (120, 120), and the line is 120. Each line is read straight from the top pair.

The weights themselves are not even needed for the answer; only the `best` values are. We keep both to stay close to the story, and because a follow-up might ask for the top plate too.

Now the tempting wrong turn. "I only need the heaviest, so 1 variable `best` is enough. On a push, `best = max(best, w)`." Run it on Example 1. After 4 pushes, `best` is 450. Then `-` takes 450 off. The variable still says 450. **But this gives the wrong answer!** The right line is 300. 1 variable cannot go back, because it has forgotten what the heaviest was before 450 arrived. Resetting it only when the pile is empty, as our `wrong-global-max` does, fixes nothing in between.

The `multiset` plan has its own trap, and it comes straight from the chapter's trap list. On a pop, the natural line is `ms.erase(top)`. On a `multiset`, `erase(value)` removes **every** copy of that value. In Example 2 the multiset holds 500 and 500. The 1st `-` calls `erase(500)`, and both copies vanish, although 1 plate of 500 is still on the pile. The program then thinks the pile has no plates in its multiset. To remove 1 copy, write `ms.erase(ms.find(top))`: `find` gives an iterator to 1 copy, and erasing an iterator removes only that element.

Now let's look at each language.

**C++: `stack<pair<int, int>>`.** `push({w, best})` adds a pair, `top()` reads it, `pop()` removes it and returns `void`, and `empty()` tells whether anything is left. `top()` and `pop()` on an empty stack are undefined behaviour, so both are guarded by `empty()`. Reading is done with `cin` after `ios::sync_with_stdio(false)` and `cin.tie(nullptr)`, and all lines go into 1 `string`. A `char` read with `cin >> cmd` skips spaces and newlines by itself, so `+` and `-` are read cleanly.

**Java: 2 `int` arrays and a height.** The reference keeps `plates[h]` and `best[h]` with 1 shared height `h`. A pop is just `h--`. This avoids boxing every weight into an `Integer`. Other choices also work. `ArrayDeque<int[]>` with `push`, `peek` and `pop` is clean, but remember that `ArrayDeque` does not accept `null`, so never push a missing value into it. The old `Stack<Integer>` class works too. It is synchronized and slower, but with 10^5 commands it is still fast enough here. Input is read with a small hand-written reader over `DataInputStream`, and the output goes into 1 `StringBuilder`.

**Python: 2 lists.** `append` and `pop` at the end of a list are O(1). `best[-1]` is the answer. Always check `if plates:` before `pop()`, because `pop()` on an empty list raises `IndexError`.

**JavaScript and C.** JavaScript arrays have `push` and `pop` at the end in O(1), so 2 arrays do the job. C has no stack type, so the reference uses 2 arrays and a height, exactly like the Java version.

## Writing The Solution

If the plan is clear, the code is short. Sanity checks first:

- Does every push store the heaviest from the bottom up to the new plate, not only the new weight?
- Does a push on an empty pile store the new weight itself as the heaviest?
- Does `-` on an empty pile do nothing and print `EMPTY`?
- Is the top read only when the pile is not empty?
- Are equal weights treated as separate plates?
- Is all output collected in 1 buffer and printed once?

[[code-tabs]]

The C++ and Java code follow the plan line by line. A push computes `best` from the top entry and stores it with the weight. A pop removes the top entry if there is one. Then the program prints the top entry's `best`, or `EMPTY`. C++ uses `stack<pair<int, int>>` and 1 output `string`. Java uses 2 `int` arrays with a shared height and a `StringBuilder`. The Python version keeps 2 lists of the same length.

## Testing / Reflection

Let's run the Python code on a small input: `+ 6`, `+ 9`, `+ 9`, then 4 times `-`. Watch the 2 lists and each printed line.

[[visual:plate-dry-run]]

After `+ 6` the lists are [6] and [6], and the line is 6. After `+ 9` they are [6, 9] and [6, 9], and the line is 9. The 2nd `+ 9` adds another 9 with best 9. The 1st `-` removes 1 plate of 9, and the other 9 is still on the pile, so the line is 9. The 2nd `-` removes it, and the best below is 6. The 3rd `-` empties the pile, and the last `-` finds it empty. The output is 6, 9, 9, 9, 6, EMPTY, EMPTY.

**Time complexity:** O(q). Every command is 1 push or 1 pop and 1 read of the top, each O(1). Reading and printing are O(q).

**Space complexity:** O(q) for the 2 stacks in the worst case, when every command is a push.

Interesting observations:

- **A stack can carry a running summary.** The maximum "up to here" is stored with each entry, and popping brings the old maximum back with no work.
- **The heap is not always the answer to "maximum".** It is when the elements leave in order of size. Here they leave in order of arrival, so a stack fits better.
- **`multiset::erase(value)` erases every copy.** Use `erase(find(value))` to remove 1.
- **1 variable can follow a maximum that only grows, not one that can shrink.** Compare `merged-distinct-list`, where nothing ever leaves and 2 variables are enough.

How we tested it:

- The brute force, which scans the whole pile after every command, checked every small test.
- Tests where the heaviest plate is popped while other plates remain catch the 1-variable program.
- Tests with many plates of the same heaviest weight catch `multiset::erase(value)`.
- Tests with 10^5 pushes, or a tall pile that keeps changing at the top, make the copy-and-scan program run far past its limit.
- Tests that start with `-`, or pop more times than they push, check the `EMPTY` lines.

Common mistakes:

- Keeping 1 variable for the maximum and not restoring it on a pop.
- Erasing a value from a `multiset` when you meant to erase 1 copy.
- Calling `top()` or `pop()` on an empty C++ stack, or `pop()` on an empty Python list.
- Copying a `std::stack` to look inside it.
- Pushing `null` into a Java `ArrayDeque`.
- Reaching for a heap when only the top of the pile ever changes.

Related problems in this chapter: `merged-distinct-list` (a running maximum and minimum when nothing ever leaves) and `remove-index-or-value` (another container trap, where the call you write removes something other than what you meant).

Interview follow-ups:

- **What if we also need the lightest plate?** Store a 3rd number in each entry: the lightest from the bottom up. It works the same way.
- **What if plates are taken from the bottom instead (a queue)?** A queue can be built from 2 stacks, an "in" stack and an "out" stack, each carrying its own running maximum. The maximum of the queue is the larger of the 2 tops. Each plate moves from "in" to "out" at most once, so this is O(1) amortised per command.
- **What if any plate can be pulled out by its position?** Then the "from the bottom up to here" summary breaks, and a `multiset` (with `erase(find(x))`) or a segment tree is the right tool.

**Revision card:** for "the maximum of a stack after every push and pop", store pairs (value, maximum so far) in the stack: C++ `stack<pair<int, int>>`, Java 2 `int` arrays or `ArrayDeque<int[]>`. A push stores `max(w, top.best)`; a pop just pops; the answer is `top.best`, in O(1). 1 variable cannot go back after a pop, scanning is O(n), and on a `multiset` use `erase(find(x))`, not `erase(x)`.

**When a container only changes at its top, let each entry remember the answer up to itself.**
