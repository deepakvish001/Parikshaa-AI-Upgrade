## Problem

**Batches join a line at the back and leave from the front. At any moment, answer: what is the gcd of all batch sizes still in the line? Every command must be fast.**

```text
Input    Output
8        6
+ 12     12
+ 18     2
?        18
-        8
+ 8
?
-
?
```

With `12, 18` in line the gcd is 6. After 12 leaves and 8 joins, the line is `18, 8` and the gcd is 2. After 18 leaves, only `8` is left.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the question that matters is: "how often do the questions come, and how long can the line be?" If the line is short or the questions are rare, a simple loop is enough. Here both can be large, so we need something smarter.

Let's break the statement into its **key parts**:

- The batches form a **queue**: join at the back, leave from the front.
- `-` prints the size of the batch that leaves, or `EMPTY`.
- `?` asks for the **gcd of everything in the line right now**.
- The gcd of an empty line is **0**. That fits the rule `gcd(0, v) = v`: 0 is the "neutral" value for gcd.
- Up to `100000` commands, sizes up to `10^9`.
- The statement asks for a **queue made of two stacks**.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
void pushBatch(long long x);   // join at the back
long long popBatch();          // oldest batch, or -1 if empty
long long lineGcd();           // gcd of the whole line, 0 if empty
```

We don't know every line yet. But we already know two of the three: the lesson showed a queue made of two stacks, with push and pop. The new part is `lineGcd`.

### Questions about the input

- Can `-` or `?` come when the line is empty? **Yes.** Print `EMPTY` or `0`.
- Can the same size appear many times? **Yes.** That does not change anything for the gcd.
- How big are the sizes? **Up to `10^9`.** They fit in 32 bits, and every gcd is at most the largest size.

### Questions about the speed

- How long can the line be? **Up to about `100000` batches.**
- How many questions can there be? **Also up to about `100000`.**
- So can each `?` walk the line? **No.** A line of `40000` batches and `60000` questions would cost `2.4 · 10^9` gcd steps.

### Questions about gcd itself

- What is `gcd(0, v)`? **`v`.** Every number divides 0, so the common divisors of 0 and `v` are the divisors of `v`.
- What is `gcd(0, 0)`? **0**, by the usual convention. That is the answer for an empty line.
- Does the order of the numbers matter? **No.** `gcd(a, b) = gcd(b, a)` and `gcd(gcd(a, b), c) = gcd(a, gcd(b, c))`.
- How fast is one gcd? **Very fast**: Euclid's algorithm replaces `(a, b)` by `(b, a % b)` until `b` is 0, and the numbers shrink quickly, at most about 45 steps for numbers up to `10^9`.

### Questions about the output

- Do `+` lines print anything? **No.**
- What does `?` print on an empty line? **0.**

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
+ 6, + 10, + 15, ?   ->  1
-, ?                 ->  6, then 5
-, ?                 ->  10, then 15
```

**Why this example?** `gcd(6, 10) = 2`, `gcd(10, 15) = 5`, `gcd(6, 15) = 3`, but `gcd(6, 10, 15) = 1`. The answer can **go up** when a batch leaves: from 1 to 5 when 6 leaves. So we cannot keep one number and only make it smaller.

```text
+ 2, + 3, ?, -, ?, -, ?, -   ->  1, 2, 3, 3, 0, EMPTY
```

**Why this example?** The line empties completely. After `+ 2, + 3` the gcd is 1. The first `-` prints 2, and the line `3` has gcd 3. The second `-` prints 3, and the empty line has gcd 0. The last `-` finds nothing: `EMPTY`. It checks both empty cases in one go.

```text
+ 4, + 6, -, + 9, ?   ->  4, then 3
```

**Why this example?** After `-`, the batch 6 is still waiting, and 9 joins behind it. The gcd must cover both `6` and `9`: `gcd(6, 9) = 3`. In the two-stack picture, 6 sits on the out-stack and 9 on the in-stack, so the answer has to combine the two stacks.

We will use the first sample for the hand run: it has two pushes, a pop that moves the in-stack, a push onto the in-stack while the out-stack is busy, and a pop that does not move anything.

Some observations:

- The gcd of a set of numbers **does not depend on their order**. `gcd(12, 18, 8)` is the same in any order. Also, `gcd(a, b, c) = gcd(gcd(a, b), c)`: we can split the line into parts, take the gcd of each part, and combine.
- When a batch **joins**, the new answer is easy: `gcd(old answer, x)`.
- When a batch **leaves**, there is no easy update. Knowing that `gcd(12, 18) = 6` tells us nothing about `gcd(18)` alone. Gcd cannot be "undone".
- A **stack** has no such problem. If each stack cell stores "the gcd of me and everything below me", then removing the top just reveals the cell below, whose stored gcd is still right.

These four points are the whole solution: a stack can keep a gcd, a queue can be made from two stacks, and the gcd of the whole line is the gcd of the two parts.

### Brute force

The most direct idea: keep a deque, and for every `?` fold gcd over the whole line.

```python
g = 0
for x in line:
    g = gcd(g, x)
print(g)
```

It is correct, and it is our brute force for small tests. But each question costs `O(n)` gcd steps. On a test where `40000` batches wait and then `60000` questions come, that is `2.4 · 10^9` gcd steps. Even in C++ that takes many seconds. Our anti tests are built exactly like this, and they keep the gcd above 1, so a loop that stops early at gcd 1 does not escape.

### A tempting shortcut that fails

With sums there is a famous trick: keep a running total, add on push, subtract on pop. Let's try the same with gcd:

```text
running = gcd of all pushes so far
on pop:  ???  (there is no "un-gcd")
```

Push 12 and 18: running = 6. Now 12 leaves. The true answer is 18, but from 6 and 12 alone we cannot get 18 back: `gcd(6, 12) = 6`, and 6 is not 18. Subtraction works for sums because every number has an opposite. Gcd has nothing like that. If we simply keep the running gcd and ignore pops, we answer 6 forever even though 18 is alone in the line.

**Lesson: before you reuse a trick, check which property it needs. Prefix sums need subtraction; gcd has none, so we need a structure that never has to undo anything.**

### Optimal

**Step 1: a stack that knows its gcd.** Store, in each cell, the value and the gcd of that value and every value below it:

```text
push 12:  cell (12, gcd 12)
push 18:  cell (18, gcd(12, 18) = 6)
push 8:   cell (8,  gcd(6, 8) = 2)
```

The gcd of the whole stack is the stored gcd of the **top** cell. Popping the top cell reveals the cell below, which still holds the right gcd for what is left. Nothing is ever undone; we just stop looking at the top.

**Step 2: a queue from two stacks.** As in the lesson: push onto `in`; to pop, if `out` is empty, move every item from `in` to `out` (this reverses them, so the oldest is on top), then pop from `out`. **Move only when `out` is empty.**

**Step 3: gcd for both stacks.**

- For `in`, we never pop single items: it is emptied all at once by a move. So one running number is enough: `in_g = gcd(in_g, x)` on push, and `in_g = 0` after a move.
- For `out`, items leave one by one from the top, so it needs the gcd per cell, as in step 1. We fill these while moving: each moved item gets `gcd(gcd of the cell below, x)`.

**Step 4: answer.** Every batch in the line is either on `in` or on `out`. So the gcd of the line is `gcd(in_g, gcd stored at the top of out)`, where an empty part counts as 0.

```python
def push_batch(x):
    global in_g
    inv.append(x)
    in_g = gcd(in_g, x)


def pop_batch():
    global in_g
    if not outv:
        while inv:
            x = inv.pop()
            g = gcd(outg[-1] if outg else 0, x)
            outv.append(x)
            outg.append(g)
        in_g = 0
    if not outv:
        return -1
    outg.pop()
    return outv.pop()


def line_gcd():
    return gcd(in_g, outg[-1] if outg else 0)
```

Let's run it by hand on the first sample, from index 0:

```text
command  in-stack (bottom..top)  in_g  out-stack (bottom..top) with gcds   printed
+ 12     [12]                    12    []
+ 18     [12, 18]                6     []
?                                                                          gcd(6, 0) = 6
-        move 18: out [18 (18)]; move 12: out [18 (18), 12 (6)]; in_g = 0
         pop 12                  0     [18 (18)]                           12
+ 8      [8]                     8     [18 (18)]
?                                                                          gcd(8, 18) = 2
-        out not empty: no move; pop 18
                                 8     []                                  18
?                                                                          gcd(8, 0) = 8
```

Look at the move. 18 is moved first, so it lands at the bottom of `out` with gcd 18. Then 12 lands on top with `gcd(18, 12) = 6`. The oldest batch, 12, is on top, ready to leave. After it leaves, the cell below still says 18, which is right for a line that holds only 18 on that side.

> **Note:** The two stacks split the line into two parts: the **older** part on `out` (oldest on top) and the **newer** part on `in` (newest on top). The gcd of the whole line is the gcd of the two parts. This "split into two halves and combine" view is the key to the whole problem, and it works for any operation that can combine two parts, not only gcd.

Now the second sample. `?` on an empty line gives `gcd(0, 0) = 0`, and `-` finds both stacks empty: `EMPTY`. Then `+ 1000000000` and `+ 600000000` make `in_g = 200000000`, so `?` prints 200000000. The `-` moves both: 600000000 to the bottom of `out` with gcd 600000000, then 1000000000 on top with gcd 200000000. It pops 1000000000. The last `?` gives `gcd(0, 600000000) = 600000000`.

It helps to draw the line and the two stacks side by side. Take the moment after `+ 8` in the first sample:

```text
the line, oldest to newest:        18      8
                                   |       |
out-stack (top = oldest):        [18]      |
in-stack  (top = newest):                 [8]

answer = gcd( gcd of out = 18 , gcd of in = 8 ) = 2
```

The line is cut into two pieces at some point. The older piece lives on `out`, upside down, and the newer piece lives on `in`. Each piece knows its own gcd, and the answer joins the two. Where the cut is depends on when the last move happened, but the answer does not care.

**Why is the answer always right?** Two facts stay true after every command:

1. Every batch in the line is on exactly one of the stacks, and `out` (top to bottom) followed by `in` (bottom to top) is the line from oldest to newest.
2. `in_g` is the gcd of everything on `in`, and each `outg[i]` is the gcd of `outv[0..i]`.

A push keeps both: it adds to `in` and updates `in_g`. A pop without a move removes the top of `out` and its gcd cell; the cells below are unchanged and still right. A move takes `in` from the top down, so the newest batch goes to the bottom of `out` and the oldest ends on top, and each new gcd cell is computed from the cell below. Then `in` is empty and `in_g = 0` is its gcd. With both facts true, `gcd(in_g, top of outg)` is the gcd of the whole line.

Here is one more run, with two moves, to see that a move happens only when `out` is empty. The commands are `+ 30, + 42, -, + 70, + 105, ?, -, -, ?`:

```text
command  in (bottom..top)  in_g  out (bottom..top) with gcds      printed
+ 30     [30]              30    []
+ 42     [30, 42]          6     []
-        move: out [42 (42), 30 (6)], in_g = 0; pop 30         30
+ 70     [70]              70    [42 (42)]
+ 105    [70, 105]         35    [42 (42)]
?                                                               gcd(35, 42) = 7
-        out not empty: pop 42                                  42
-        out empty: move: out [105 (105), 70 (35)]; pop 70      70
?                          0     [105 (105)]                    gcd(0, 105) = 105
```

The second `-` does **not** move, even though `in` holds two batches, because 42 is still waiting on `out` and it is older than both. Only the third `-`, which finds `out` empty, moves 70 and 105. The last gcd, 105, is much bigger than the earlier gcd, 7: it went up as the small common factors left the line.

### Wrong turns

A wrong turn worth seeing: move from `in` to `out` on **every** pop.

```java
// wrong here: no "if (outTop == 0)"
while (inTop > 0) { /* move one item onto out */ }
```

On the first sample, the second `-` comes when `out` still holds 18 and `in` holds 8. The wrong code moves 8 on top of 18, and the pop returns 8 instead of 18. The gcd answers are still right, because gcd does not care about order, but the batch that leaves is wrong. **Lesson: the rule "move only when `out` is empty" is what keeps the order. It is the same rule as in the lesson's two-stack queue, and adding an aggregate does not change it.**

The second wrong turn is the one from the shortcut above: a single running gcd of all pushes. It passes tests where batches never leave, and fails as soon as a small batch leaves the line.

A third, quieter wrong turn: computing the gcd of a moved cell from `in_g` instead of from the cell below it. Before the move, `in_g` is the gcd of **all** of `in`. If every moved cell copies that one value, each cell claims the gcd of the whole old `in`, not of the part below it. After the oldest batch leaves, the next cell still holds the old gcd, which may be too small. On `+ 4, + 6, -, ?` the cell under 4 would say `gcd = 2` while only 6 is left, and `?` would print 2 instead of 6. Each cell must describe **itself and what is below it**, nothing more.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a push update **only** `in` and `in_g`? Yes.
- Does a pop move items **only** when `out` is empty? Yes.
- Does the move compute each new gcd from the cell **below** it, with 0 for the first one? Yes.
- Is `in_g` reset to 0 after the move? Yes, because `in` is now empty.
- Does a pop remove the gcd cell together with the value? Yes.
- Does `?` treat an empty part as 0? Yes, and `gcd(0, 0) = 0` gives 0 for an empty line.

A few notes on the languages:

- **C++**: we write our own `gcdOf` with a loop. Never call your own function `gcd` with `using namespace std`: it can clash with `std::gcd`.
- **Java**: the stacks are plain `long[]` arrays of size `q` with a top index. `ArrayDeque<Long>` would work too, but boxing every number is slower.
- **Python**: `math.gcd` handles 0 correctly: `gcd(0, v) = v`.
- **C and JavaScript**: the same arrays and the same loop for gcd.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about what each stack must remember.

## Testing / Reflection

Let's watch the code on the first sample, step by step: pushes update the in-stack's gcd, the first pop moves both batches and stores a gcd for each cell, and the questions combine the two stacks.

[[visual:roti-gcd-dry-run]]

### What is the time complexity?

Follow one batch through its life. It is pushed onto `in` once (one gcd), moved to `out` once (one gcd), and popped once. So over the whole run there are at most `3` stack steps and `2` gcd computations per batch. Each `?` is one more gcd. A gcd of numbers up to `10^9` takes at most about 45 loop steps (Euclid's algorithm needs about `log_φ` of the numbers), and usually far fewer.

So the total is `O(q · log V)`, where `V = 10^9`: the time complexity is **amortized** `O(log V)` per command. One single pop can be slow, when it moves `50000` batches at once, but that work is paid for by the `50000` pushes before it.

| version | one `?` | one `-` | worst test |
|---|---|---|---|
| rescan the deque | `O(n)` gcds | `O(1)` | about `2.4 · 10^9` gcds |
| running gcd only | `O(1)` | `O(1)` | wrong answers |
| two stacks with gcds | `O(log V)` | amortized `O(log V)` | about `3 · 10^5` gcds |

Let's count the anti test exactly. It pushes `40000` batches, all multiples of one big number, and then asks `60000` questions:

- the rescan does `60000 · 40000 = 2.4 · 10^9` gcd steps, each with at least one division: many seconds even in C++;
- the two stacks do `40000` gcds while pushing and `60000` gcds for the questions, about `10^5` gcds in total, a few milliseconds.

The anti test has no pops at all, so here even the move never happens. On the wave tests, where the line fills and drains again and again, the moves do happen, and each batch is still moved only once.

### What is the space complexity?

The two stacks together hold every batch once, and `out` stores one extra gcd per cell: `O(q)`.

### Interesting observations

- The same structure works for **any** way of combining that is associative: min, max, sum, product modulo a prime, bitwise OR, bitwise AND. Only the combine step changes. For min you would store "the smallest so far" in each cell. This is why the pattern is worth learning once.
- For sums, the two stacks are not needed, because subtraction can undo a sum. For gcd, min and max, nothing can undo, and the two stacks are the simple way out.
- The order inside the line does not matter for the gcd, yet the two-stack order rule still matters, because `-` must print the **oldest** batch.
- The out-stack's gcd cells are filled from the bottom up, so the bottom cell holds a single value and the top cell holds the gcd of the whole out-stack. Reading only the top is enough for `?`, and popping only from the top is enough for `-`. We never need the cells in the middle except as "the next top".
- A gcd can only stay the same or go down when a batch joins, but it can **go up** when a batch leaves. The stored gcd per cell is what lets it go back up without any recomputation.

### Is "amortized" good enough here?

One pop can move all the batches at once, so a single command can take tens of thousands of steps. Is that a problem? For a judge, no: only the total time counts, and the total is small. For a real mess counter it would also be fine, because a few milliseconds of delay once in a while is not noticed. But in some systems, like a car's brake controller, every single step must be quick, and there a ring buffer that never moves anything is the safer choice. The lesson made the same point: amortized `O(1)` means the **sum** is small, not that every step is small. When a problem or an interviewer cares about the worst single step, say so and choose the structure for it.

### How to test your own code

Before you submit, try these small cases by hand:

- `+ 6, + 10, + 15, ?, -, ?, -, ?`: must print `1, 6, 5, 10, 15`.
- `+ 4, + 6, -, + 9, ?`: must print `4, 3`: the answer mixes both stacks.
- `?` and `-` on an empty line: `0` and `EMPTY`.
- `+ 2, + 3, -, + 4, -, ?`: must print `2, 3, 4`. The second `-` must print 3, not 4: check that you did not move while `out` was not empty.

### Where this shows up for real

Monitoring systems keep the minimum, maximum or sum of the readings in a recent window: the newest reading joins, the oldest leaves, and a dashboard asks for the aggregate all the time. Stream processing libraries use exactly this two-stack trick, sometimes under the name "two-stack aggregation", because it works for any combine step and needs no inverse. In contest problems it appears as "queue with minimum" or "queue with gcd", and it is the building block for many problems about windows of an array.

### Common mistakes

- Moving from `in` to `out` when `out` is not empty.
- Keeping one running gcd and never removing anything from it.
- Forgetting to reset `in_g` to 0 after a move.
- Computing a moved cell's gcd from `in_g` instead of from the cell below.
- Popping the value but not its gcd cell, so the stored gcds slide out of step.
- Answering `?` from only one of the stacks.
- Printing 1 for an empty line instead of 0: the statement asks for 0, the neutral value of gcd.

### Reading the code once more

Look at the three functions together and notice how little each one does. `pushBatch` is two lines. `lineGcd` is one line. All the care is in `popBatch`, and even there the rule fits in one sentence: if `out` is empty, pour `in` into it, building the gcd cells as you go; then take the top. When a structure is this small, it is easy to check by hand, and that is a good sign. If your version needs many special cases, for example one branch for "both stacks have items" and another for "only `in` has items" inside `lineGcd`, look for the single rule that covers them: here it is "an empty part counts as 0".

### Edge cases our tests check

Questions on an empty line, a single batch, a batch of 1 that keeps the gcd at 1 until it leaves, a large prime, a gcd that goes up when a batch leaves, a push while the out-stack is busy, two moves in one test, long lines with a large common factor, waves of filling and draining, and anti tests with `40000` waiting batches and `60000` questions.

### Interview follow-ups

- "Print the gcd after every command, not only on `?`." Nothing changes: `lineGcd` is cheap, so call it after each command.
- "Answer the minimum instead of the gcd." Same structure: store the minimum so far in each `out` cell and keep a running minimum for `in`.
- "Also allow `pop_back`, the newest batch leaves." Then you need a deque made of two stacks, and when one side is empty you split the other side in half and rebuild both. It is still amortized `O(1)` stack steps per operation, but the argument is harder.
- "The mess wants the gcd of only the newest `k` batches after each push." Push the new batch, pop the oldest when the line has more than `k`, and ask. The same queue answers it, each step amortized `O(log V)`.

**Reflection: gcd cannot be undone, but a stack never needs to undo: it just stops looking at its top. Two such stacks make a queue, and the answer for the whole line is the gcd of the two halves.**
