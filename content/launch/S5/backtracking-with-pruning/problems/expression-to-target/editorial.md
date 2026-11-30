## Problem

**A card has up to 9 digits `s` and a target `T`. Between neighbouring digits write nothing, `+` or `-`, with no number starting with `0` (except `0` itself). Print every expression whose value is `T`, in the order "nothing, then `+`, then `-`" gap by gap, and then their count. Write the backtracking `build(i, done, last, ...)` and the function `findExpressions(s, T)`.**

```text
Input      Output
1          1+0+5
105 6      1-0+5
           2
```

`1+0+5` and `1-0+5` are both 6. `1+05` would also be 6, but `05` starts with a zero, so it does not count.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask early how the answers must be ordered. When a problem asks you to print all answers "in a fixed order", the order is usually a hint about the order in which your search should try its choices.

Let's break the statement into its **key parts**:

- The digits keep their **order**. We only choose what goes into each **gap**.
- Each gap has **3 choices**: nothing (join the digits), `+`, or `-`.
- There is **no sign before the first digit**, so the first number is never negative.
- **No leading zeros**: `0` is a number, but `05`, `00` or `007` are not.
- We print **all** expressions with value `T`, in a **fixed order**, then their **count**.
- If none works, we print just **`0`**.

Before any logic, let's write the shape of the two functions we will fill in:

```cpp
void build(int i, long long done, long long last, const string& s, long long T, const vector<long long>& rest,
           const vector<long long>& pow10, string& expr, vector<string>& found) {
    // base case: i == n, check done + last == T
    // prune: stop if T can no longer be reached
    // choice 1: nothing (join), choice 2: '+', choice 3: '-'
}

vector<string> findExpressions(const string& s, long long T) {
    // prepare rest[] and pow10[], start with the first digit as last
}
```

We don't know every line yet. But we know the state: the position `i`, the finished part `done`, the number being written `last`, and the text `expr`. And we know the template: choose, explore, unchoose.

### Questions about the input

- How long is `s`? **1 to 9 digits.**
- Can `s` start with `0`? **Yes.** Then the first number must be exactly `0`.
- Can `T` be negative? **Yes**, from `-10^9` to `10^9`.
- How many cards? **Up to 100.**
- Do the values fit in an `int`? **Yes.** The largest number is `999999999`. We check the bound test below too.

### Questions about the output

- How many expressions can one card have? **At most `3^8 = 6561`** for 9 digits. The most answers we found for one card is 368, for `111111111` with `T = 1`.
- What if there is none? **Print `0`.**
- Is `0` a valid number? **Yes**, alone. `1+0+5` is fine.

### Questions about the search

- Is the number of expressions small? **Yes**: at most 6561 per card, 656100 for 100 cards.
- So is the plain search fast enough? **Only if each expression costs `O(1)`.** Parsing a text per expression is not.
- Do we need every answer? **Yes**, so we cannot stop at the first one. Every branch that can still reach `T` must be explored.
- Can we know early that a branch is dead? **Yes**, with a bound on how far the rest of the digits can move the value.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = 105, T = 6   ->  1+0+5, 1-0+5   (count 2)
```

**Why this example?** It is the first sample, and it has the zero trap. `1+05` has the value 6 too, and a program that forgets the leading-zero rule prints it.

```text
s = 123, T = -22  ->  1-23   (count 1)
```

**Why this example?** The minus sign belongs to the **whole** number `23`, not only to the digit `2`. When we read `1-2` and then join `3`, the number changes from `-2` to `-23`. A careless update gives `-2 · 10 + 3 = -17` instead.

```text
s = 2020, T = 0  ->  20-20, 2+0-2+0, 2+0-2-0, 2-0-2+0, 2-0-2-0   (count 5)
```

**Why this example?** It is the second sample's first card. It shows the order: `20-20` comes first because its first gap is "nothing", and "nothing" comes before `+`. It also shows that `+0` and `-0` are both allowed and give the same value, so they are **two different** expressions.

We will use the first sample for the hand run: it is short, and it has both a join and the zero rule.

Some observations:

- With `n` digits there are `n - 1` gaps, so at most `3^(n-1)` expressions. For 9 digits that is 6561. Trying all of them is fine **if each try is cheap**.
- The order in the statement is exactly "try nothing, then `+`, then `-` at each gap, from left to right". A depth-first search that tries its choices in this order **finds the expressions already sorted**. We never need to sort.
- The value of an expression can be built **while we go**: we never need to read the finished text again.

### Brute force

The most direct idea: list every choice of the 8 gaps, build the text, check the zero rule, and let the language evaluate the text.

```python
from itertools import product

for ops in product(["", "+", "-"], repeat=len(s) - 1):
    expr = s[0] + "".join(o + c for o, c in zip(ops, s[1:]))
    numbers = expr.replace("-", "+").split("+")
    if any(len(x) > 1 and x[0] == "0" for x in numbers):
        continue
    if eval(expr) == T:
        found.append(expr)
```

`product` lists the choices in dictionary order of `["", "+", "-"]`, which is our order. So this is correct, and it is our `brute.py`.

But look at the cost. For each of the 6561 expressions it builds a text, splits it, and parses it with `eval`. In Python that is about 8 microseconds each. With 100 cards of 9 digits we have 656100 texts, about 5 seconds. The time limit is 3 seconds. The work per expression is the problem, not the number of expressions.

### Optimal

We fix the cost in two steps, and then add a prune.

**Step 1: carry the value, not only the text.** Let's keep two numbers while we build:

- `done`: the sum of the numbers that are finished (they have a sign after them);
- `last`: the number we are writing right now, **with its sign**.

At the start, `done = 0` and `last` is the first digit. At each gap we choose:

- **Nothing:** the next digit `d` joins `last`. If `last` is positive, it becomes `last · 10 + d`. If `last` is negative, it becomes `last · 10 - d`. (For `-2` and `3`: `-20 - 3 = -23`.)
- **`+`:** `last` is finished: `done` becomes `done + last`, and a new number `last = +d` starts.
- **`-`:** the same, but the new number is `last = -d`.

When all digits are used, `last` is finished too, and the value is `done + last`. Each step is now a few additions, so a leaf costs `O(1)` instead of a parse.

**Step 2: the zero rule, inside the search.** When may a digit join `last`? Only when `last` does not stand for a lone `0`. A number without leading zeros is `0` only if it is the single digit `0`. So the rule is simply: **join only if `last != 0`**. This also covers `-0`, which is `0` too. If `s` starts with `0`, the first number is `0` and can never grow.

Here is the search:

```python
def build(i, done, last, expr):
    if i == n:
        if done + last == T:
            found.append("".join(expr))
        return
    d = int(s[i])
    if last != 0:
        expr.append(s[i])
        build(i + 1, done, last * 10 + d if last > 0 else last * 10 - d, expr)
        expr.pop()
    expr.append("+" + s[i])
    build(i + 1, done + last, d, expr)
    expr.pop()
    expr.append("-" + s[i])
    build(i + 1, done + last, -d, expr)
    expr.pop()
```

The `expr` list is our state. Each choice appends a piece (choose), calls the next gap (explore), and pops the piece (unchoose). `done` and `last` are passed as arguments, so they undo themselves: the caller's copies never changed.

**Step 3: a bound.** Suppose `T = 10^9`. No expression of 9 digits can reach that, yet the search above still visits all 9841 calls of the tree. Can we stop earlier? Let's ask: from the state `(i, done, last)`, how far can the final value move away from `done`?

The final value is `done + L + F`, where `L` is the final form of `last` (maybe with more digits joined) and `F` is the sum of the numbers still to come. Suppose `last` gets `j` more digits. Then `|L| = |last| · 10^j + (those j digits as a number)`. The numbers after it are made from the remaining digits, and splitting digits only makes the total smaller than reading them as one number. So `|F|` is at most the remaining digits as one number. Adding up:

```text
|L + F|  <=  |last| * 10^j + int(s[i..i+j-1]) + int(s[i+j..])
         <=  |last| * 10^(n-i) + int(s[i..])
```

So if `|T - done| > |last| · 10^(n-i) + rest[i]`, where `rest[i]` is `s[i..]` read as one number, **no leaf below this call can have the value `T`.** We return at once. We compute `rest[]` and the powers of ten once per card.

The prune is safe: it only cuts subtrees with no answer. So the answers and their order do not change; we only skip dead branches.

How much does it save? Here are the call counts on our tests, for 100 cards of 9 digits each:

| cards | calls without the bound | calls with the bound |
|---|---|---|
| T is the value of a random expression | 984100 | 456904 |
| T between -100 and 100 | 984100 | 595240 |
| T anywhere from -10^9 to 10^9 | 984100 | 1552 |

When `T` is far, almost the whole tree dies at the root. When `T` is small and common, about 40 percent is cut: branches that join many digits make huge numbers that cannot come back to `T`. For one card `987654321` with `T = 10^9` the bound stops the search after 1 call.

> **Note:** The bound is not what makes this problem pass. Step 1 already makes every call `O(1)`, and 984100 cheap calls take a fraction of a second. The bound is the habit the chapter teaches: before you explore, ask "can this branch still win?" On harder problems that question is the difference between passing and timing out.

**Do the numbers fit in an `int`?** `last` and every value are at most `999999999` in size. In the bound, the right side `|last| · 10^(n-i) + rest[i]` is at most `10^n - 1 = 999999999`, because `|last|` has `i` digits. `done` is at most `99999999` in size, so `|T - done|` stays below `1.2 · 10^9`, under `2^31 - 1 = 2147483647`. So `int` works. Our references use 64-bit integers anyway; it costs nothing and protects you if the limits grow.

Let's run the search by hand on the first sample, `s = 105`, `T = 6`. The search starts with `last = 1`. Here is the whole tree, in the order the calls happen:

```text
build(1, done=0, last=1, "1")
  nothing: build(2, done=0, last=10, "10")
    nothing: leaf "105"     value 105
    '+':     leaf "10+5"    value 15
    '-':     leaf "10-5"    value 5
  '+': build(2, done=1, last=0, "1+0")
    nothing: not allowed (last is a lone 0)
    '+':     leaf "1+0+5"   value 6   found
    '-':     leaf "1+0-5"   value -4
  '-': build(2, done=1, last=0, "1-0")
    nothing: not allowed (last is a lone 0)
    '+':     leaf "1-0+5"   value 6   found
    '-':     leaf "1-0-5"   value -4
```

Look at what each frame needs to remember. The frame `build(2, done=1, last=0, "1+0")` does not know how it got there, and it does not need to: `done` and `last` say everything about the past that matters for the future. Two different texts with the same `i`, `done` and `last` would have exactly the same subtree below them.

11 calls, 7 leaves, 2 answers, printed in the order they were found, then the count 2. The two missing leaves are `1+05` and `1-05`, cut by the zero rule.

Why does this search print the answers in the statement's order? Take two answers `A` and `B`, and look at the first gap where they differ. Up to that gap both follow the same path down the tree, so they sit in the same call. In that call the loop tries "nothing", then `+`, then `-`. If `A` has the earlier choice at that gap, the whole subtree that holds `A` is explored, and finished, before the subtree that holds `B` is even entered. So `A` is found first. This is the same argument for every pair, so the list comes out in order.

Let's check it on the card `2020` with `T = 0`. The first call has `last = 2`, and its first choice joins `0`: `last = 20`. That subtree holds `20-20`, which is found first. Only after it is done does the search try `2+0...` and then `2-0...`:

```text
build(1, 0, 2, "2")
  nothing: last = 20 ... finds 20-20
  '+': last = 0 (a lone 0, so no join next)
    '+': 2+0+2 ...  2+0+20, 2+0+2+0, 2+0+2-0: none is 0
    '-': 2+0-2 ...  finds 2+0-2+0 and 2+0-2-0
  '-': last = 0
    '+': 2-0+2 ...  none is 0
    '-': 2-0-2 ...  finds 2-0-2+0 and 2-0-2-0
```

Five answers, in exactly the order of the expected output.

Let's also see the bound fire inside a real tree. Take the card `123456789` with `T = 100`. Suppose the search has written `12345+6`. Now `i = 6`, `done = 12345` and `last = 6`. The digits left are `789`, so the right side is `6 · 10^3 + 789 = 6789`. The left side is `|100 - 12345| = 12245`. Since `12245 > 6789`, nothing that comes after can pull the value down to 100: even `12345 - 6789` is `5556`. The call returns at once and never makes its three children, so nothing below `12345+6` is visited. For the card `987654321` with `T = 10^9` the bound fires in the very first call: the right side is `9 · 10^8 + 87654321 = 987654321`, which is smaller than `10^9`.

Now let's list the stack frames step by step for the card `123` with `T = -22`, to see `last` carry its sign:

1. `build(1, 0, 1, "1")`. The first choice is nothing: `last` becomes `12`.
2. `build(2, 0, 12, "12")` tries nothing (`123`), `+` (`12+3`) and `-` (`12-3`). None is `-22`. It returns.
3. Back in frame 1, the choice `+`: `build(2, 1, 2, "1+2")`. Its leaves are `1+23` (24), `1+2+3` (6) and `1+2-3` (0). It returns.
4. Back in frame 1, the choice `-`: `build(2, 1, -2, "1-2")`. Here `last` is `-2`.
5. Its first choice joins `3`: `last` becomes `-2 · 10 - 3 = -23`. The leaf has `done + last = 1 - 23 = -22`. Found.
6. Its other leaves `1-2+3` (2) and `1-2-3` (-4) are not `-22`.

Step 5 is the place where the sign matters. With `last · 10 + d` the leaf would compute `1 + (-17) = -16`, and `1-23` would be lost.

Now let's look at the wrong turns, because each one is a real mistake.

**Wrong turn 1: leading zeros.** A learner keeps the sign and the size of the number apart, `sign` and `num`, and always lets a digit join: `num = num · 10 + d`. It looks clean. But on `105` it also prints `1+05`, and on `1005` it prints `1+005` and `1+0+05`. **Lesson: a rule about the input format is a rule of the search. Check it at the moment a choice is made, here before the join.**

**Wrong turn 2: the sign of a joined number.** A learner keeps `last` with its sign but joins with `last · 10 + d` every time. For positive numbers it is right, so short tests pass. For `1-23` it computes `-17`. **Lesson: when the state holds a signed number, check each update with a negative value by hand.**

**Wrong turn 3: forgetting the last number.** A learner adds `last` to `done` only at a sign, and at the end compares `done` with `T`. But the last number has no sign after it, so it is never added. On the card `7` with `T = 7` it prints `0`. On `9` with `T = 0` it prints the expression `9` as an answer. **Lesson: at the base case, finish what is still open. Here that is `last`.**

**Wrong turn 4: carrying only the text.** A learner builds the text recursively and calls `eval` at every leaf. It is correct, and it is exactly the brute force in recursive form. On 100 cards of 9 digits it makes 656100 `eval` calls and takes about 5 seconds. **Lesson: if a value can be updated in `O(1)` per step, carry it in the state instead of recomputing it at the end.**

**Wrong turn 5: a bound that is too tight.** A learner wants a simpler prune: "the digits left can add at most `rest[i]`, so stop if `|T - done - last| > rest[i]`". It forgets that `last` itself can still grow. On the card `105` with `T = 105`, the first call has `done = 0`, `last = 1` and `rest[1] = 5`. The test says `104 > 5` and stops, so the answer `105` is lost. **Lesson: a prune must hold for every way the branch can continue. Write down the largest change that is still possible, including the part of the state that is not finished yet.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the search start with `last` as the first digit and `done = 0`? Yes.
- Is the order of the choices nothing, `+`, `-`? Yes, so the answers come out sorted.
- Is the join allowed only when `last != 0`? Yes.
- Does the join use `last · 10 - d` when `last` is negative? Yes.
- Does the base case check `done + last`, not only `done`? Yes.
- Is the bound `|T - done| > |last| · 10^(n-i) + rest[i]`, with `rest[]` computed once per card? Yes.
- Does every append to `expr` have its pop? Yes, in Python and C++; Java cuts the `StringBuilder` back to its old length; C writes into a buffer at position `len`.
- Is the depth safe? At most 9 frames.

[[code-tabs]]

A word on the five languages. Python and JavaScript keep `expr` as a list of pieces and join it only when an answer is found. C++ keeps one `string` and pushes and pops characters. Java keeps one `StringBuilder` and cuts it back with `setLength`. C writes the pieces into a `char` buffer at position `len` and prints an answer the moment it is found; the next choice simply writes over the same positions, so there is nothing to pop. In every language the text is shared by all calls, and the undo is what keeps it right.

Notice how little the code does at each call: one comparison for the bound, then three calls with two additions each. The thinking was in choosing the state.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each leaf shows its value, and the two leaves equal to 6 are saved.

[[visual:expression-dry-run]]

### What is the time complexity?

The tree has at most `1 + 3 + 9 + ... + 3^(n-1)` calls, about `1.5 · 3^(n-1)`, and each call does `O(1)` work, plus `O(n)` to copy an expression that is found. So the time complexity is `O(3^(n-1))` per card, at most 9841 calls for 9 digits, and fewer with the bound. For 100 cards that is under a million calls. In Python our reference takes about a tenth of a second on the hardest test, while the version that parses each text takes about 5 seconds.

### What is the space complexity?

`O(n)` for the stack and the text being built, plus the list of answers, at most 368 of them for one card in our tests.

### Interesting observations

- The search order and the output order are the same thing. Choosing the loop order "nothing, `+`, `-`" is how we satisfy the statement, without any sorting.
- `+0` and `-0` give the same value but are different texts, so both are printed. The count counts texts, not values.
- The sign of a number lives in `last` itself. That keeps the state small: two numbers and a position.
- The count of calls depends only on the digits, not on `T`, when there is no bound. With the bound, the same card can take thousands of calls for one target and 1 call for another.
- The bound uses the fact that a block of digits read as one number is at least as big as any sum of its pieces. That one inequality gives a safe and cheap prune.

### How we checked it

We ran the search against `brute.py` on many small random cards, with targets that are hit, targets that are small, targets that are far, and strings with many zeros. Both must print exactly the same lines, in the same order. A wrong prune would quietly drop answers, and a wrong order would swap lines, so both kinds of bug are caught. We also counted calls with the bound switched on and off on the same cards; the table above comes from those runs.

The zeros change the size of the tree. A lone `0` cannot be joined, so the card `000000000` has only `2^8 = 256` expressions, all with the value 0, and all of them are printed. A card with no zeros has the full 6561.

### Common mistakes

- Allowing a join after a lone `0`: expressions like `1+05`.
- Joining with `last · 10 + d` when `last` is negative.
- Comparing `done` with `T` at the end and forgetting `last`.
- Allowing a sign before the first digit: `-99` would wrongly become reachable for `99`.
- Printing the count before the expressions, or printing nothing (instead of `0`) when there is no answer.
- Building every text and evaluating it at the end: correct, but too slow in Python.
- A bound that ignores that `last` can still grow: it cuts real answers, such as `105` on the card `105` with `T = 105`.

### Edge cases our tests check

A single digit (equal to `T` and not equal); the single digit `0`; a negative `T` with one digit; the largest number `999999999`; `T = 10^9` and `T = -10^9`, which nothing reaches; the smallest value `1-23456789`; zeros in the middle (`1005`); a card of nine zeros with 256 answers; strings that start with `0`; minus signs before joined numbers (`123` with `-22`, `98765` with `-30`); 30 cards of `111111111` with 368 answers each; and 100 cards of 9 digits with near, small and far targets.

### Interview follow-ups

- "Also allow `*`." Then `last` is not enough: `2+3*4` must undo the `+3` before multiplying. Keep the last **term** and multiply it, a classic extension of the same state.
- "Only count the expressions, for 15 digits." 3^14 is about 4.8 million leaves; the same search works in C++. For more digits, notice that the count from position `i` depends on `done` and `last`, and look for repeated states.
- "The digits may also be reordered." Then the search has two layers: a permutation of the digits, as in the earlier chapter, and the gaps inside it. The tree grows by a factor of up to `9!`, so pruning becomes essential.
- "Print the expression closest to `T`." Keep the best difference seen so far, and use the same bound to prune branches that cannot beat it.

**Reflection: the slow version and the fast version try exactly the same 6561 expressions. The fast one wins because its state already holds the value. Choose the state so that each step is cheap, and then prune with a bound.**
