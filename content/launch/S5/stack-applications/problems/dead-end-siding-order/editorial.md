## Problem

**Coaches `1, 2, …, n` arrive in order. Each must pass through a dead-end siding (a stack) to reach the departure line. Print the moves `I` (into the siding) and `O` (out of it) that make the coaches leave in the order `p`, or `NO`.**

```text
Input      Output
2          IIOOIO
3          NO
2 1 3
3
3 1 2
```

For `2 1 3`: 1 and 2 go in, 2 comes out, 1 comes out, then 3 goes in and out. For `3 1 2`: after 3 leaves, coach 2 is in front of coach 1, so 1 can never leave next.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here: "can a coach skip the siding?" (no), "can a coach go back from the siding to the main line?" (no), and "if there are several ways, which one do I print?" (there is only ever one way, and we will see why).

Let's break the statement into its **key parts**:

- Coaches arrive in the **fixed order** `1, 2, …, n`. We cannot change that.
- The siding is a **stack**: only the coach at the open end can come out, and it is the one that went in last.
- Every coach goes **in once** and **out once**, so a full answer has exactly `2n` letters.
- The departure line must receive the coaches **exactly** in the order `p`.
- Some orders are **impossible**. Then we print `NO`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
string sidingMoves(int n, const vector<int>& p) {
    // simulate the siding with a stack
    // return the moves, or "NO"
}
```

### Questions about the input

- Is `p` always a permutation of `1 … n`? **Yes.**
- Can `n` be 1? **Yes.** The answer is `IO`.
- How big is `n`? Up to `10^5`, with all orders together at most `10^5` coaches.

### Questions about the output

- How long is an answer? **Exactly `2n` letters**, or the word `NO`.
- Can an answer start with `O`? **No.** The siding starts empty.
- Is the answer unique? **Yes.** We prove it below.

### Picturing the siding

It helps to draw the three tracks side by side. On the right, the main line holds the coaches that have not arrived yet, with the next one nearest the junction. In the middle, the siding holds the coaches that went in, closed end on the left. On the left, the departure line collects the coaches that left, in the order they left. An `I` moves the front coach of the right track into the middle; an `O` moves the open-end coach of the middle to the left. At every moment each coach is on exactly one of the three tracks, and coaches on the right and on the left never change their order. Only the middle track can **reverse** some of them, and only in the LIFO way.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
p = 1 2 3 4 5   ->  IOIOIOIOIO
```

**Why this example?** The arrival order itself. Each coach goes in and straight out again. The siding never holds more than one coach.

```text
p = 4 3 2 1     ->  IIIIOOOO
```

**Why this example?** The reverse order. Everything goes in, then everything comes out. This is the deepest the siding can get, and it shows that several coaches can leave **one after another** without a new coach coming in between.

```text
p = 3 1 2       ->  NO
```

**Why this example?** The smallest impossible order. Coach 3 must leave first, so 1 and 2 must already be inside, with 2 nearer the open end. After 3 leaves, coach 2 blocks coach 1.

We will use the first sample for the hand run: one possible order and one impossible one.

Some observations:

- When coach `p_1` leaves, every coach with a smaller number has already arrived, and the ones that did not leave yet are **inside** the siding.
- Inside the siding, the coaches are in **arrival order** from the closed end to the open end: a later coach always sits nearer the open end.
- So the question at every moment is only: is the coach that must leave **next** at the open end right now? If yes, should it leave now?

### Brute force

Try every possible sequence of moves. At each step there are at most two choices: bring the next coach in (if any is left), or send the coach at the open end out (only if it is the next one in `p`). A depth-first search over these choices finds a sequence that sends all coaches out, or proves there is none.

```python
def go(nxt, st, left, moves):
    if left == n:
        found.append("".join(moves))
        return
    if nxt <= n:            # try I
        ...
    if st and st[-1] == p[left]:   # try O
        ...
```

It is correct, and it is how we check the fast answer on tiny tests. But the number of sequences can grow exponentially with `n`, and with `n = 10^5` it would never finish.

### Optimal

The search has a secret: **one of the two choices is never right**. Look at the moment when the coach at the open end is exactly the coach that must leave next.

- If we send it **out** now, we are on track.
- If we bring another coach **in** instead, that coach sits on top of the one that must leave next. The waiting coach cannot leave until the new one leaves, but the new one must leave **later** in `p`. So the order is broken forever.

So whenever the top is the next coach to leave, it **must** leave now. And when it is not, the only possible move is to bring the next coach in. Every move is forced. That gives a simple greedy:

1. For `i = 1, 2, …, n`: push coach `i` (write `I`).
2. After each push, **while** the siding is not empty and its top is `p[j]` (the next coach to leave): pop it (write `O`) and move `j` forward.
3. At the end, if the siding is **empty**, every coach left in order: print the moves. If not, print `NO`.

```python
def siding_moves(n, p):
    st = []
    moves = []
    j = 0
    for i in range(1, n + 1):
        st.append(i)
        moves.append("I")
        while st and st[-1] == p[j]:
            st.pop()
            moves.append("O")
            j += 1
    if st:
        return None
    return "".join(moves)
```

Let's see the forced move fail on purpose. Take `p = 2 1 3`. After `I I`, coach 2 is at the open end and must leave next. Suppose we bring coach 3 in instead:

```text
siding [1, 2, 3]   next to leave: 2
```

Now coach 3 is in front of coach 2. Coach 3 can leave only after coaches 2 and 1, but it blocks coach 2. Whatever we do next, coach 2 cannot get out before coach 3, so the order `2 1 3` is lost. Waiting was the mistake; leaving at once was the only safe move, here and in every case like it.

Because each move was forced, the moves we print are the **only** correct ones. That is why the answer is unique.

Let's run the first sample by hand. The siding is drawn from the closed end to the open end.

```text
p = 2 1 3
i=1  push 1  siding [1]      top 1, next to leave 2: no
i=2  push 2  siding [1, 2]   top 2 == 2: out, j=1
             siding [1]      top 1 == 1: out, j=2
             siding []
i=3  push 3  siding [3]      top 3 == 3: out, j=3
end  siding empty            moves IIOOIO
```

```text
p = 3 1 2
i=1  push 1  siding [1]          next to leave 3: no
i=2  push 2  siding [1, 2]       no
i=3  push 3  siding [1, 2, 3]    top 3 == 3: out, j=1
             siding [1, 2]       top 2, next to leave 1: no
end  siding not empty            NO
```

The `while` matters in the first run: after coach 2 leaves, coach 1 is at the open end and is also next, so it leaves right away, before coach 3 arrives.

Now the second sample, `3 2 4 5 1`:

```text
i=1 push   [1]
i=2 push   [1, 2]
i=3 push   [1, 2, 3]    out 3, out 2     [1]
i=4 push   [1, 4]       out 4            [1]
i=5 push   [1, 5]       out 5, out 1     []
moves IIIOOIOIOO
```

Coach 1 waits at the closed end the whole time, and leaves last. The siding is allowed to hold an old coach for a long time, as long as nothing has to pass it.

#### Why "empty at the end" is the whole test

If the order is possible, the forced moves make it, and every coach leaves, so the siding ends empty. If the siding is not empty after all `n` coaches came in, then the coach at the open end is not the next to leave, no coach is left to bring in, and no move is possible at all. So the order cannot be finished. **Empty at the end** means possible; **not empty** means impossible. Nothing else needs checking.

> **Note:** This is the same final check as in bracket matching: a string is balanced only if the stack is empty at the end. In both problems, forgetting it turns "some items were never matched" into a wrong "yes".

#### A longer impossible order, traced

Take `p = 2 4 1 3`.

```text
i=1 push   [1]
i=2 push   [1, 2]     out 2             [1]      next to leave: 4
i=3 push   [1, 3]                                next: 4
i=4 push   [1, 3, 4]  out 4             [1, 3]   next to leave: 1
end        [1, 3] is not empty                   NO
```

Coach 1 had to leave right after coach 4, but coach 3 had gone in on top of it to let coach 4 arrive. Here the three coaches `1 < 3 < 4` must leave as `4, 1, 3`: that is the pattern of `3 1 2` hidden inside a longer order.

### Wrong turns worth seeing

**`if` instead of `while`.** "After each coach goes in, check once whether the top can leave." Then in `4 3 2 1`, after coach 4 goes in and leaves, coaches 3, 2 and 1 are all ready, but only one check was made. Nothing else comes in to trigger more checks, and the program says `NO` to a possible order. **Lesson: one push can free a whole chain of pops. Keep popping while you can.**

**No final check.** The loop is right, but the program prints the moves it collected even when the siding is still full. For `3 1 2` it prints `IIIO`, which is not even `2n` letters. **Lesson: a simulation must check that it reached the goal, not just that it ran out of input.**

**Looking at the top of an empty siding.** In Java, `while (st.peek() == p[j])` looks harmless. But when the last coach in the siding leaves, `peek()` returns `null`, and comparing `null` with an `int` unboxes it and throws `NullPointerException`. In C++, `back()` on an empty `vector` is undefined behaviour. **Lesson: test `empty()` before every look at the top, even inside a loop condition.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we push every coach `1 … n` exactly once? Yes.
- Is the pop a **while** loop, with an **empty check** first? Yes.
- Does `j` never pass `n`? Yes: we pop only when `p[j]` matches the top, and there are only `n` pops.
- Do we print `NO` exactly when the siding is **not empty** at the end? Yes.
- Is the answer `2n` letters when it is not `NO`? Yes.

In C and Java the siding is a plain `int` array with an index, and the moves are written into a `char` buffer or a `StringBuilder`. In Python and JavaScript we collect the letters in a list and join them once at the end, which is much faster than adding to a string letter by letter.

[[code-tabs]]

Notice how short this part is. The real work was in proving that every move is forced. Once that proof is clear, the code is just the proof written as a loop: push, pop while the top is next, and check that nothing is left.

## Testing / Reflection

Let's watch the code on the first sample: coaches go in one by one, leave as soon as they are next, and the second order gets stuck.

[[visual:siding-dry-run]]

### What is the time complexity?

Each coach is pushed once and popped at most once, so all the `while` loops together run at most `n` times. One order costs `O(n)`, and the time complexity is `O(N)` in all, with `N ≤ 10^5` the total of all `n`.

### What is the space complexity?

The siding holds at most `n` coaches, and the answer has `2n` letters. So `O(n)`.

### Interesting observations

- The impossible orders are exactly those that contain the pattern of `3 1 2` inside them: three coaches `a < b < c` that must leave in the order `c, a, b`. Coach `c` leaves while `a` and `b` are inside with `b` in front of `a`.
- For `n` coaches, the number of possible orders is a Catalan number: 1, 2, 5, 14, 42 for `n = 1 … 5`. Out of `n!` orders, very few are possible when `n` grows, which is why random orders of large size are almost always `NO`.
- A `I`/`O` string is a valid move list exactly when every prefix has at least as many `I` as `O`, and the totals are equal. That is the bracket rule again, with `I` as `(` and `O` as `)`.
- The answer for the order `p` and the answer for the bracket check share one idea: **the newest unfinished thing must be finished first**.

### A quick sanity check on any output

Three facts let you check an answer by eye. It has exactly `2n` letters. Reading from the left, the number of `O` never gets ahead of the number of `I`. And if you replay the moves on paper with a stack, the coaches leave in the order `p`. The third check is the real one, and it is quick to write as a small test helper.

### Common mistakes

- Popping with `if` instead of `while`.
- Forgetting the final empty check.
- Looking at the top of an empty stack.
- Building the answer string with `+` letter by letter in a slow language: in Python this can copy the whole string on each step and turn `O(n)` into `O(n^2)`.
- Printing both the moves and `NO`, or printing moves for an impossible order.
- Not resetting the siding and `j` between orders: coaches left over from an impossible order then spill into the next one.

### How the tests catch each wrong idea

- The `burst` and `rev` tests have long runs of coaches that leave one after another: `if` instead of `while` says `NO` there.
- The `late` tests make the mistake appear only at the very end, with the siding still holding coaches: a missing final check prints moves.
- Any order where the siding empties in the middle (the first sample) makes `peek()` return `null` in Java.

### Edge cases our tests check

One coach, two coaches in both orders, the arrival order, the reverse order of `10^5` coaches, the smallest impossible order, two reversed blocks, pairs swapped, an order where a coach goes in on top of others and leaves at once, and `10^4` tiny random orders.

### Interview follow-ups

- "Count the possible orders for `n` coaches." That is the Catalan number `C(2n, n) / (n + 1)`.
- "Two sidings in a row." Then many more orders become possible; the greedy no longer decides everything, and the problem gets much harder.
- "The coaches may leave from the main line directly, without the siding." Then an `I` followed at once by `O` can be shortened to one move, but which orders are possible does not change.
- "For an impossible order, print the first coach that cannot leave on time." It is `p[j]` at the moment the loop ends: the next coach that should have left while the siding was still full.
- "The coaches arrive in a given order `a` instead of `1 … n`." Push `a_1, a_2, …` instead of `1, 2, …`; the greedy and the final check stay the same.
- "Print the largest number of coaches that are ever in the siding at the same time." Track the size of the stack after each push and keep the maximum; for the reverse order it is `n`, for the arrival order it is 1.

**Reflection: the search looked like it had two choices at every step, but one of them was always fatal. Once we proved that, the search became a simple loop with a stack, and the same proof told us the answer is unique and that "empty at the end" is the only check we need.**
