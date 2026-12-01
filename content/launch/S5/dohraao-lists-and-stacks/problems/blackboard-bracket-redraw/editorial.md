## Problem

**A string of `(` and `)` must become balanced. Turning a `(` into a `)` costs `a` seconds, and turning a `)` into a `(` costs `b` seconds. Print the smallest total time, or `-1` if it cannot be done. There are `t` such strings.**

```text
Input          Output
3              5
2 3            8
())(           -1
4 1
((((
1 1
(()
```

On the first board `()` is already fine. A `)` with no partner and a `(` with no partner are left, and both must be turned: 3 + 2 = 5 seconds. The other two boards show a cheap fix of a longer string and an impossible one.

## Understand The Problem

This is a revision problem, so it does not say "stack" anywhere. It talks about a blackboard and a monitor with a duster. But "balanced brackets" is one of the first signals in the lesson's table, and "the smallest total time" asks for a greedy choice on top of it. Let's find both ideas before we write code.

Let's break the statement into its **key parts**:

- The string has only `(` and `)`, and we can only **turn** brackets, never add or remove them. The length stays the same.
- Turning has **two different prices**: `a` for `(` → `)`, and `b` for `)` → `(`.
- We want the **cheapest** set of turns that makes the string **balanced**.
- If it is impossible, print `-1`. If it is already balanced, the answer is 0.
- Many strings in one input; their total length is at most `8 · 10^5`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long minRedrawTime(const string& s, long long a, long long b) {
    // return the cheapest total time to make s balanced, or -1
}
```

We don't know the body yet. But we know the input, the output and their types.

### Questions about the input

- Can a string have odd length? **Yes.** And a balanced string always has even length, because every `(` has its own `)`.
- Can `a` and `b` be different? **Yes**, very different: one can be 1 and the other `10^9`.
- Can a string already be balanced? **Yes.** Then nothing is turned.
- Can a string be one bracket long? **Yes**, and then the answer is `-1`.
- Does the order of the boards matter? **No.** Each board is its own question; nothing carries over from one board to the next.
- Can turning a matched bracket ever help? **No**, and the proof below shows it: the cheapest plan only touches the leftovers.

### Questions about the numbers

- How many turns can be needed? **At most about `n / 2`**, as we will see: `4 · 10^5` for the longest string.
- How big can the answer be? **`4 · 10^5 · 10^9 = 4 · 10^{14}`.** Far beyond 32 bits. Even two turns at `10^9` pass `2^31 - 1`.

### Questions about the output

- One line per board? **Yes**, the time or `-1`.

> **Note:** Two quick checks save a lot of trouble here. First, an odd length is always `-1`, and that check must come **before** any formula, or the formula prints a believable number. Second, the two prices belong to two different groups of brackets; swapping `a` and `b` gives right answers only when `a = b`, which is exactly the case most hand tests use.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's first ask: which brackets are already fine?

**Observation 1: matched pairs never need a turn.** Walk the string from left to right with the bracket stack of the stack chapter. A `(` goes on the stack and waits. A `)` takes the newest waiting `(` off the stack: they are a matched pair. If the stack is empty, the `)` has no partner: it is **lonely**. At the end, the `(` still on the stack are **waiting** with no partner.

**Observation 2: the leftovers always look like `)))...(((`.** Every lonely `)` came when no `(` was waiting. Every waiting `(` came after the last lonely `)`, or else that `)` would have matched it. So if we cross out the matched pairs, what is left is some lonely `)` followed by some waiting `(`. Call their counts `c` and `o`.

**Observation 3: the leftover groups must be fixed among themselves.** A row of `c` lonely `)` becomes balanced by turning the first half of them into `(`: `))))` → `(())`. A row of `o` waiting `(` is fixed by turning the last half into `)`: `((((` → `(())`. If `c` and `o` are both odd, one extra `)` and one extra `(` are left in the middle, as `)(`, and both must be turned. All of that is `⌈c / 2⌉` turns of `)` and `⌈o / 2⌉` turns of `(`:

```text
answer = b · ⌈c / 2⌉ + a · ⌈o / 2⌉        (and -1 if the length is odd)
```

`c` and `o` always have the same parity when the length is even: the matched pairs take an even number of brackets, so `c + o` is even.

Let's look at three examples before we look for speed.

```text
a = 4, b = 1, s = ((((   ->  8
```

**Why this example?** It is in our first sample. Four `(` wait, so two of them must turn into `)`, at `a = 4` seconds each: 8. If `a` and `b` are mixed up, the answer comes out as 2. The two prices are far apart on purpose.

```text
a = 7, b = 2, s = )(   ->  9
```

**Why this example?** It is in our second sample. One lonely `)` and one waiting `(`: both groups are odd. Half of one, rounded down, is 0, so a solution that rounds down pays nothing, but `)(` is not balanced. Both must turn: 2 + 7 = 9.

```text
a = 1, b = 1, s = (()   ->  -1
```

**Why this example?** An odd number of brackets. No turning can help, because turning never changes the length. A solution without the odd check computes `⌈0 / 2⌉ + ⌈1 / 2⌉ = 1` and prints 1.

### Brute force

The first idea that is surely correct: try every set of brackets to turn. For `n` brackets there are `2^n` sets. For each, turn those brackets, check the result with a balance counter, and keep the cheapest balanced one.

```python
for mask in range(1 << n):
    depth, cost, ok = 0, 0, True
    for i in range(n):
        ch = s[i]
        if mask >> i & 1:
            cost += a if ch == "(" else b
            ch = ")" if ch == "(" else "("
        depth += 1 if ch == "(" else -1
        if depth < 0:
            ok = False
            break
    if ok and depth == 0:
        best = cost if best == -1 else min(best, cost)
```

It is our `brute.py`, and it only runs on strings of up to 14 brackets. It is still very useful: it does not trust any of our observations, so it is the referee that checks them.

The second slow idea is the one most learners write first, and it is not exponential at all: **rub out every `()` again and again until none is left.** What remains is `)))...(((`, and the formula finishes the job.

```python
while "()" in s:
    s = s.replace("()", "")
```

It gives the right answers. But think of `((((...))))`, deeply nested. Each round removes only the innermost pair, because only one `()` touches. A string of `8 · 10^5` brackets needs `4 · 10^5` rounds, and each round reads the whole string: about `10^{11}` character steps. Our anti tests are exactly such strings, and this idea gets TLE on them.

**Lesson: crossing out pairs is the right idea, but doing it on the string again and again repeats work. The stack crosses out each pair at the moment its `)` arrives, once.**

### Optimal

We combine two ideas of the revision: the **bracket stack** to cancel matched pairs in one pass, and a **greedy count** of the leftovers, which we prove is the best possible.

#### The stack, as a counter

In the bracket chapter the stack held the brackets themselves, because there were several kinds: round, square and curly. Here all brackets look alike, so the stack holds only copies of `(`, and the only thing we ever need is its **size**. So the stack becomes one number, `waiting`:

```python
for ch in s:
    if ch == "(":
        waiting += 1        # push
    elif waiting > 0:
        waiting -= 1        # pop: a matched pair
    else:
        lonely += 1         # no '(' to match
```

It is still a stack: `waiting += 1` is a push, `waiting -= 1` is a pop, and `waiting > 0` asks "is the stack empty?". Writing it as a counter saves memory and time, but the thinking is the stack's.

Then:

```python
if len(s) % 2 == 1:
    return -1
return b * ((lonely + 1) // 2) + a * ((waiting + 1) // 2)
```

`(x + 1) // 2` is `⌈x / 2⌉` for whole numbers `x ≥ 0`.

#### Why no plan can be cheaper

The formula gives **a** plan. We must show that no plan is cheaper. Look at two parts of the string.

- **The part up to the last lonely `)`.** In this part, every `(` was matched by a `)` inside the same part, and `c` more `)` are lonely. So the part has `c` more `)` than `(`. In a balanced string, every beginning part has at least as many `(` as `)`. Turning a `)` into `(` changes that difference by 2, and turning a `(` into `)` makes it worse. So **at least `⌈c / 2⌉` brackets of this part must be turned from `)` to `(`**, at `b` each.
- **The part from the first waiting `(` to the end.** By the same reasoning, read from the right, it has `o` more `(` than `)`, and in a balanced string every ending part has at least as many `)` as `(`. So **at least `⌈o / 2⌉` brackets of this part must be turned from `(` to `)`**, at `a` each.

The two parts do not overlap: the last lonely `)` comes before the first waiting `(`. So these are different brackets, and every plan pays at least `b · ⌈c / 2⌉ + a · ⌈o / 2⌉`. Our plan pays exactly that. So it is the best.

#### Why our plan really balances the string

Turn the first `⌈c / 2⌉` lonely `)` into `(` and the last `⌈o / 2⌉` waiting `(` into `)`. The matched pairs stay matched. The lonely group becomes `(())` (or `(()` with one extra `(` when `c` is odd), and the waiting group becomes `(())` (or `())` with one extra `)` when `o` is odd). When both are odd, the extra `(` on the left and the extra `)` on the right match each other around everything in between. So the whole string is balanced.

#### What the monitor actually does

It helps to say the plan in the story's words. The monitor reads the board from left to right with one finger counting open brackets. Every `)` that finds the count at 0 gets a small tick: it is lonely. At the end, the count tells her how many `(` were never closed. Then she redraws the first half of the ticked `)` into `(`, and the last half of the unclosed `(` into `)`, rounding each half up. Nothing else on the board is touched. That is one pass to count and one pass to redraw, and the time she spends is exactly the formula. Our program does only the counting pass, because the question asks for the time, not for the new board.

#### Hand run from index 0

Let's run the first board of the first sample, `s = ())(`, `a = 2`, `b = 3`.

```text
i = 0, '(': push               waiting 1, lonely 0
i = 1, ')': pop, a pair        waiting 0, lonely 0
i = 2, ')': stack empty        waiting 0, lonely 1
i = 3, '(': push               waiting 1, lonely 1
length 4 is even
answer = b · ⌈1 / 2⌉ + a · ⌈1 / 2⌉ = 3 · 1 + 2 · 1 = 5
```

The second board, `((((` with `a = 4`, `b = 1`, pushes four times: `waiting = 4`, `lonely = 0`, and the answer is `4 · ⌈4 / 2⌉ = 8`. The third board, `(()`, has odd length and gives `-1` before the loop. The output is `5, 8, -1`, as expected.

#### Hand run on the second sample

```text
board 1: ))))((((, a = b = 10^9
         four ')' with an empty stack: lonely 4; four '(': waiting 4
         answer = 10^9 · 2 + 10^9 · 2 = 4000000000
board 2: )(, a = 7, b = 2
         lonely 1, waiting 1
         answer = 2 · 1 + 7 · 1 = 9
board 3: (())(), a = b = 5
         push, push, pop, pop, push, pop: lonely 0, waiting 0
         answer = 0
```

The first answer, `4 · 10^9`, does not fit in 32 bits. In C++ `b * ((lonely + 1) / 2)` with `int` operands is computed in `int` and wraps before it is stored anywhere, so the operands themselves must be `long long`.

#### A longer case by hand

Take our edge test `)()()()(` with `a = 9`, `b = 4`:

```text
')' lonely 1;  '(' waiting 1;  ')' pair, waiting 0;  '(' waiting 1;  ')' pair, waiting 0
'(' waiting 1; ')' pair, waiting 0;  '(' waiting 1
lonely 1, waiting 1  ->  answer = 4 · 1 + 9 · 1 = 13
```

The three pairs in the middle never matter. The answer depends only on the one lonely `)` at the start and the one waiting `(` at the end, which must both turn, so the result is `)` → `(` and `(` → `)`: `(()()())`, which is balanced. Matched pairs in between are carried along untouched.

#### The same counts as a picture

There is a second way to see `c` and `o`, without any stack. Walk the string and keep a **balance**: `+1` for `(`, `-1` for `)`. Draw it as a line that goes up and down. For `))()(((` it is:

```text
step:     0   1   2   3   4   5   6   7
char:         )   )   (   )   (   (   (
balance:  0  -1  -2  -1  -2  -1   0   1
```

The lowest point of the line is `-2`, so the string has `c = 2` lonely `)`: each time the line goes below every earlier point, a `)` found nobody. The line ends at `1`, which is `1 - (-2) = 3` above its lowest point, so `o = 3` `(` are still waiting. The stack counts and this picture always agree: `c = -(lowest balance)` and `o = final balance + c`. Here the length is 7, odd, so the answer is `-1` anyway; drop the last `(` and the counts become `c = 2`, `o = 2`, giving `b + a`.

This picture also explains the lower bound in one line: a balanced string's line never goes below 0 and ends at 0. Each turn of `)` into `(` lifts the rest of the line by 2, and each turn the other way lowers it by 2.

#### Cancelling in any order leaves the same leftovers

The stack cancels pairs in one particular order: each `)` takes the newest waiting `(`. The slow solution cancels them in another order: all touching `()` at once, round after round. Do they always leave the same `c` and `o`? Yes. Both only ever remove a `(` together with a later `)`, so the balance line keeps its lowest point and its end point relative to each other, and those two numbers fix `c` and `o`. So any honest way of crossing out pairs leads to the same `)))...(((`, and the formula does not depend on how we found it. That is why the slow solution, although slow, is never wrong.

#### Counting the slow rounds

Take `((((()))))`, five pairs nested inside each other. Round 1 finds one `()` in the middle and removes it, leaving `(((())))`. Round 2 removes the next one, and so on: five rounds, each reading the whole remaining string, `10 + 8 + 6 + 4 + 2 = 30` character steps. For `n` brackets nested like this it is about `n^2 / 4` steps. For `n = 8 · 10^5` that is `1.6 · 10^{11}`. The stack reads each bracket once: `8 · 10^5` steps.

#### Checking the formula against the brute force

The proof above is short, so it is worth testing anyway. We ran the brute force (every set of turns) and the formula side by side on thousands of random strings of up to 10 brackets, with random prices from 1 to 5, so that both "cheap `a`" and "cheap `b`" cases appear. They always agreed. A few of them, as a table:

```text
string     a  b   c  o   answer
)(         3  4   1  1   4 + 3 = 7
))((       1  5   2  2   5 + 1 = 6
()))((     2  2   2  2   2 + 2 = 4
((((()     4  1   0  4   0 + 8 = 8
```

#### Wrong turns worth seeing

**Wrong turn 1: rounding down.** `c / 2` and `o / 2` in integer division round down. For `)(` both are 0, and the solution says "already balanced". **Lesson: when a group of odd size must be split into pairs, one element is left over; round up, or check the odd case by hand.**

**Wrong turn 2: the prices swapped.** The lonely `)` must become `(`, which costs `b`; the waiting `(` must become `)`, which costs `a`. With `a = b` in your tests, both orders agree, so this bug hides. **Lesson: test with very different values for values that play different roles.**

**Wrong turn 3: no odd check.** The formula always produces a number. An odd string has no answer, so the check must come first. **Lesson: before a formula, ask whether an answer exists at all.**

**Wrong turn 4: `int` for the cost.** Two turns at `10^9` already pass `2^31 - 1`. **Lesson: multiply the largest count by the largest price before choosing the type.**

**Wrong turn 5: rubbing out pairs in rounds.** Right answers, `O(n^2)` on deep nesting. **Lesson: the stack does the same crossing out in one pass.**

#### Why is it `O(n)`?

The loop reads each bracket once and does one constant-time step: a push, a pop, or a count. The formula is constant time. So each string costs `O(length)`, and all strings together `O(8 · 10^5)`. Even in the stack form, with a real stack, each `(` is pushed once and popped at most once: the cost check of the revision lesson.

#### How the tests were built

Random strings of `(` and `)` are a good start, but they rarely have the shapes that break wrong solutions. So the generator has modes. **lonely** writes `)))...(((` directly, with any counts, odd and even, which tests the rounding and the prices. **nearly** writes a balanced string and then turns a few brackets, so the answer is small and the matched pairs are many. **even** keeps every length even, so that the odd check is not the only thing tested. **deep** writes `((((...))))` of length up to `8 · 10^5` with a few brackets turned: the anti test for rubbing out pairs in rounds. And the prices go from 1 to `10^9`, with tests where both are `10^9`, for the 64-bit trap.

#### Hearing the signals

- "Balanced brackets", "every `(` with a `)` after it": the **bracket stack**.
- "All brackets are the same kind": the stack needs only its **size**, a counter.
- "The smallest total time" with each bracket either turned or not: a **greedy** choice. A greedy needs a proof, and the lower bound on the two parts is that proof.
- "Different prices for the two directions": keep the two leftover groups apart; each has its own price.

Could a queue work for the matching? No. A `)` must match the **newest** waiting `(`, the one most recently opened; matching the oldest would cross the pairs. Newest first is the stack's order.

> **Note:** With only one kind of bracket the counter is enough. With several kinds, such as round, square and curly brackets, a turned bracket could also change its kind, and the counter is no longer enough: the real stack of bracket kinds is needed, and the "cheapest fix" becomes a dynamic programming problem over the string. That is a good example of how one small change in a statement can change the tool.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is an odd length answered with `-1` before anything else? Yes.
- Does a `(` push (count up), and a `)` pop if possible, else count as lonely? Yes.
- Is the answer `b · ⌈lonely / 2⌉ + a · ⌈waiting / 2⌉`, with `b` for the lonely `)` and `a` for the waiting `(`? Yes.
- Are the halves rounded up, `(x + 1) / 2`? Yes.
- Is the whole computation in 64 bits, including the operands of the multiplication? Yes.
- For an already balanced string, are both counts 0 and the answer 0? Yes.

[[code-tabs]]

The C reference reads each string into one big buffer with `scanf("%800000s", ...)`, which is safe because no string is longer than `8 · 10^5`. The others read whole tokens. None of them stores more than the current string.

## Testing / Reflection

Let's watch the code on the first sample. Each `(` goes on the stack, each `)` either cancels the newest waiting `(` or becomes lonely, and the two counts at the end give the answer. The third board stops at the odd-length check.

[[visual:bracket-dry-run]]

### What is the time complexity?

One pass over each string, so the time complexity is `O(n)` per string and `O(8 · 10^5)` in total. Rubbing out pairs in rounds is `O(n^2)`, and trying every set of turns is `O(2^n · n)`.

### What is the space complexity?

`O(1)` beyond the string itself: two counters.

### Interesting observations

- Matched pairs never cost anything. The whole answer depends on two numbers, `c` and `o`.
- The leftover shape `)))...(((` is the "canonical form" of any bracket string: cancelling pairs in any order always leaves the same `c` and `o`.
- The minimum number of turns, with both prices 1, is `⌈c / 2⌉ + ⌈o / 2⌉`. With different prices the same turns are still optimal, because the two groups never compete.
- A stack whose items are all the same is a counter. Recognising that is a small but common speed-up.
- The answer splits into two independent parts, one for each price. That is why the same plan is best whatever `a` and `b` are, even when one is a million times the other.

### Common mistakes

- Rounding `c / 2` and `o / 2` down.
- Using `a` and `b` the wrong way round.
- Forgetting `-1` for odd lengths.
- `int` for the cost or for the operands of the multiplication.
- Removing `()` pairs from the string again and again.
- Matching a `)` with the oldest waiting `(` instead of the newest. (With one kind of bracket the counts come out the same, but with several kinds it is wrong, so don't build the habit.)

### Edge cases our tests check

One bracket; `()` and `)(`; only lonely `)`; only waiting `(`; both groups odd; very different prices in both directions; odd lengths mixed with even ones; matched pairs between the two groups; answers of `2 · 10^9` and `4 · 10^{14}`; and deeply nested strings of `8 · 10^5` brackets, where rubbing out pairs in rounds runs out of time.

### Interview follow-ups

- "Print one cheapest balanced string." Turn the first `⌈c / 2⌉` lonely `)` and the last `⌈o / 2⌉` waiting `(`; record their positions during the pass.
- "Instead of turning, you may only swap two brackets; each swap costs 1." Then `)(` needs one swap, and the answer is `⌈c / 2⌉` swaps when `c = o` (each swap fixes one `)` and one `(`); a nice exercise in the same counting.
- "Each bracket has its own turning price." Then "every second one" is no longer the cheapest choice, because which bracket you turn now matters. The lower-bound idea still tells you how many turns each part needs, but choosing which ones needs a smarter greedy with a heap; it is a good harder exercise.
- "Answer many questions: how many turns does the substring from `l` to `r` need?" Prefix sums of the balance and a range minimum give `c` and `o` for any substring in `O(1)` after `O(n log n)` preparation.
- "Several kinds of brackets." Then the stack of kinds is needed, and the cheapest fix is a dynamic programming problem.
- "You may also delete brackets, at cost `d` each." Then each leftover bracket can be deleted instead of paired, and the length check changes too; compare `d` with the turning prices for each leftover group, a small greedy on the same two counts.

**Reflection: this problem joined two ideas of the revision. The bracket stack, shrunk to a counter because all brackets look alike, cancelled every matched pair in one pass, and a greedy count of the leftover `)))...(((`, proved by a lower bound on two parts of the string, gave the cheapest fix with two different prices.**
