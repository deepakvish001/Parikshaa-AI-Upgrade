## Problem

**`n` wrestlers stand in a row with strengths `s_1, ..., s_n`. Again and again, two neighbours fight; the stronger one stays and is paid his strength, the other leaves. Choose the order of the `n - 1` bouts so that the total prize money is as small as possible, and print that total.**

```text
Input          Output
6              21
3 1 4 1 5 2
```

The 5 is the strongest, so he never loses. Every other wrestler loses once. The cheapest plan pays 3 + 4 + 4 + 5 + 5 = 21.

## Understand The Problem

This is a revision problem. The statement talks about wrestlers and prizes, not about stacks or lists. Two tools from the last two modules are hidden in it, and our first job is to hear them. So let's not jump to code.

Let's break the statement into its **key parts**:

- The wrestlers stand in a **row**. Only **neighbours** can fight, and the row **closes up** when someone leaves. That is a list with deletions.
- In a bout the **stronger** wins. The prize is the **winner's** strength, not the loser's.
- We pick the **order** of the bouts. Different orders give different totals.
- We print **one number**: the smallest possible total.

Before any logic, let's write the shape of the function we will fill in:

```cpp
long long minPrize(const vector<int>& s) {
    // return the smallest total prize money for the n - 1 bouts
}
```

We don't know the body yet. But we know the input, the output and their types.

### Questions about the input

- Can two wrestlers have the same strength? **Yes.** Then either may win, and the prize is the same.
- Can `n` be 1? **Yes.** No bout happens, so the answer is 0.
- Are the strengths sorted? **No.** Any order.
- Does a wrestler move when his neighbour leaves? **No.** The row closes up, but the order of the others never changes.

### Questions about the numbers

- How big is one prize? **At most `10^6`.**
- How many bouts? **`n - 1`, at most `99999`.**
- So how big is the total? **About `10^11`.** That does not fit in a 32-bit `int`, which stops at `2147483647`.

### Questions about the output

- One number? **Yes.**
- Do we print the order of the bouts? **No**, only the total.

> **Note:** A 32-bit total is the classic quiet bug here. With `10^5` wrestlers of strength near `10^6`, the sum passes `2^31 - 1` after about 2150 bouts, wraps around, and prints a believable but wrong number. Use `long long` in C++ and C, and `long` in Java, for the total.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's first count what is fixed and what we can choose.

**Observation 1: the winner of the whole dangal is always a strongest wrestler.** A strongest wrestler can never lose a bout (at worst he ties, and then we can say he won). So in the end a wrestler of the biggest strength is left.

**Observation 2: every other wrestler loses exactly once.** Each bout removes one wrestler, there are `n - 1` bouts and `n - 1` wrestlers who must leave. So the total prize is a sum over the losers: for each loser, the strength of the wrestler who beat him.

**Observation 3: a wrestler loses to a neighbour who is at least as strong as he is.** That is just the rule of a bout.

So the whole question becomes: **who should each wrestler lose to, so that the beaters are as cheap as possible?** Let's play with the first sample, `3 1 4 1 5 2`.

The first 1 stands between 3 and 4. If he fights the 3 first, the prize is 3. If he waits until the 3 is gone, he will face a 4 or something bigger. So he should lose **early**, to the **weaker** of his two neighbours.

Now the 3. His neighbours (after the 1 has left) are nobody on the left and the 4 on the right. He has to lose to the 4: prize 4.

The second 1 stands between 4 and 5. The weaker neighbour is 4: prize 4. Then the 4 loses to the 5: prize 5. The 2 at the end has only one neighbour, the 5: prize 5.

Total: 3 + 4 + 4 + 5 + 5 = 21. That is the sample answer.

A pattern is visible already: **the weak ones should fight first, and each loses to the weaker of the two neighbours he has at that moment.** Let's make that precise, and then make it fast.

Let's look at three more examples before we look for speed.

```text
n = 5, s = 2 8 8 1 6   ->  30
```

**Why this example?** It is our second sample, and it has two traps. The 1 sits between an 8 and a 6. A careless plan lets him lose to the 8 (prize 8); the right plan lets him lose to the 6 (prize 6). And the two 8s are equal, so the last bout is a tie that still costs 8. The total is 8 (for the 2) + 6 (for the 1) + 8 (for the 6) + 8 (for one 8) = 30.

```text
n = 5, s = 1 2 3 4 5   ->  14
```

**Why this example?** The strengths only go up. Every wrestler has a weaker left neighbour, so the only possible beater is the next one on the right. The cost is forced: 2 + 3 + 4 + 5 = 14. It shows that "the weaker neighbour" must mean the weaker of the neighbours **who are at least as strong as him**: the left neighbour 1 of the 2 can't beat him.

```text
n = 4, s = 5 3 3 9   ->  17
```

**Why this example?** It has equal weak wrestlers next to each other. One 3 beats the other 3 (prize 3). The 3 that is left now stands between 5 and 9 and loses to the 5 (prize 5). Then the 5 loses to the 9 (prize 9). Total 17. Watch how the tie is counted: one of the two 3s is beaten by an equal neighbour, the other is not. We will need that detail later.

### Brute force

The first idea that is surely correct is to try every plan. There are far too many orders of bouts, but we can organise them. Look at the very last bout of a stretch of the row from `i` to `j`. Before it, the left part `i..k` has been fought down to one wrestler, and the right part `k+1..j` too. The survivor of a part is always its strongest wrestler, so the last bout costs the biggest strength in `i..j`, whatever we did before. That gives a recurrence:

```text
best(i, i) = 0
best(i, j) = max(s[i..j]) + min over k in [i, j) of ( best(i, k) + best(k+1, j) )
```

This is interval dynamic programming. It is our `brute.py`. It checks every split, so it is correct, but it is `O(n^3)`: for `n = 10^5` that is about `10^15` steps. It is only for small tests.

There is a second, much better slow idea, and it is the one learners usually write: **simulate the greedy plan**. Keep the row as a **doubly linked list** (from the lists module), so that a wrestler can leave in `O(1)`:

```text
repeat n - 1 times:
    scan the row and find the weakest wrestler w (the leftmost one if there are several)
    pay min(strength of left neighbour, strength of right neighbour)   (only one, at an end)
    unlink w: next[prev[w]] = next[w], prev[next[w]] = prev[w]
```

The unlink is `O(1)`, but the scan is not. Each round walks the whole row, so the total is about `n + (n - 1) + ... = n^2 / 2` steps. For `n = 10^5` that is `5 · 10^9`, which is far beyond one second. Our anti tests have `10^5` wrestlers, and this solution gets TLE on them.

**Lesson: the linked list made each deletion cheap, but finding whom to delete is the real cost. We need a way to know, for every wrestler, his two possible beaters, without searching.**

### Optimal

First we prove the greedy, then we make it fast with a stack.

#### Why the weakest should fight first

Take any best plan. Let `m` be the weakest wrestler (the leftmost one if several are equally weak), with neighbours `a` and `b` in the starting row. In that plan, `m` loses at some moment to a neighbour `v` and the sarpanch pays `s_v`.

Change the plan: let `m` fight **first**, and lose to the weaker of `a` and `b`. Then play all the other bouts of the old plan in the same order.

- The other bouts are still legal. Removing `m` early only makes `a` and `b` neighbours earlier. Any two wrestlers who were neighbours in the old plan are still neighbours, except pairs with `m` in them, and `m` fought only once.
- The other bouts cost the same, because the same two wrestlers meet and the same one wins.
- The bout of `m` is not more expensive. When `m` lost in the old plan, his left neighbour was the survivor of a block of wrestlers that included `a`, so it was at least as strong as `a`. The same holds on the right with `b`. So `s_v ≥ min(s_a, s_b)`.

So the new plan costs at most as much as the best plan: it is also a best plan. Now `m` is gone, and the same argument works for the row that is left. Repeating it gives the **greedy rule: the weakest wrestler fights first and loses to the weaker of his two current neighbours.**

#### What the greedy pays, without simulating it

When the greedy removes a wrestler `w`, who are his current neighbours? Everyone weaker than `w` has already left (they were removed first). Among the wrestlers equal to `w`, the ones on his left have already left too, because we take the leftmost first. So:

- his left neighbour is the **nearest wrestler on his left who is strictly stronger**;
- his right neighbour is the **nearest wrestler on his right who is at least as strong**.

So each wrestler pays the smaller of those two strengths, and the answer is a sum. In the example `5 3 3 9`: the first 3 has 5 on the left and the equal 3 on the right, so he pays 3. The second 3 has 5 on the left (strictly stronger) and 9 on the right, so he pays 5. The 5 has nobody stronger on the left and 9 on the right: 9. The 9 has neither, so he is the champion. Total 17, as we found by hand.

#### The stack finds both neighbours at once

"The nearest stronger one on the left" and "the nearest one on the right that is at least as big" are exactly the questions of the monotonic stack chapter. And one pass can answer both:

- Walk the row from left to right. Keep a **stack** of wrestlers who are still waiting for a beater on their right. From bottom to top their strengths go **strictly down**.
- When wrestler `x` arrives, every top that is **not stronger** than `x` (`top ≤ x`) has just found his right beater: it is `x`. Pop him. The new top, after the pop, is strictly stronger than him and is the nearest such on his left. So he pays `min(new top, x)`, or just `x` if the stack is now empty.
- Then push `x`. The stack still goes strictly down.
- At the end, the wrestlers left on the stack never found a beater on the right. Each top pays the one just below him. The bottom one is the champion and pays nothing.

```python
for x in s:
    while stack and stack[-1] <= x:
        mid = stack.pop()
        cost = min(stack[-1], x) if stack else x
        total += cost
    stack.append(x)
while len(stack) > 1:
    mid = stack.pop()
    total += stack[-1]
```

The pop uses `<=`, not `<`. That is how equal wrestlers are counted on the right side only. With `<`, equal wrestlers would stay on the stack together, and each would be charged by the equal one below him instead; the total comes out the same. What matters is that every tie is counted from one side only, never from both.

#### Hand run from index 0

Let's run the first sample, `s = [3, 1, 4, 1, 5, 2]`. The stack is written bottom to top.

```text
i = 0, x = 3: stack empty, push            stack [3]
i = 1, x = 1: 3 > 1, no pop, push          stack [3, 1]
i = 2, x = 4: 1 <= 4, pop 1: new top 3, cost min(3, 4) = 3, total 3
              3 <= 4, pop 3: stack empty, cost 4,           total 7
              push 4                       stack [4]
i = 3, x = 1: 4 > 1, push                  stack [4, 1]
i = 4, x = 5: 1 <= 5, pop 1: new top 4, cost min(4, 5) = 4, total 11
              4 <= 5, pop 4: stack empty, cost 5,           total 16
              push 5                       stack [5]
i = 5, x = 2: 5 > 2, push                  stack [5, 2]
end:          pop 2: below it 5, cost 5,                    total 21
              stack [5]: the champion
```

The output is 21, as expected. Compare the costs with our hand plan: 3, 4, 4, 5, 5. They are the same bouts, found in a different order.

#### Hand run on the second sample

`s = [2, 8, 8, 1, 6]`:

```text
x = 2: push                                  stack [2]
x = 8: pop 2 (empty below), cost 8, total 8; push   stack [8]
x = 8: pop 8 (8 <= 8, empty below), cost 8, total 16; push   stack [8]
x = 1: push                                  stack [8, 1]
x = 6: pop 1: new top 8, cost min(8, 6) = 6, total 22; push   stack [8, 6]
end:   pop 6: below it 8, cost 8, total 30
```

The answer is 30. The 1 was charged 6, not 8, because `min` picked the right neighbour.

#### What the stack means at any moment

It helps to say in one sentence what the stack holds, because then the code checks itself. **After wrestler `i` is handled, the stack holds exactly the wrestlers among the first `i + 1` who have not yet met anyone on their right who is at least as strong.** Such wrestlers form a falling staircase: if one of them were not stronger than a later one, that later one would have beaten him. So the staircase is strictly falling, and the top is always the newest wrestler.

When a new wrestler `x` arrives, the steps of the staircase that are not stronger than `x` are exactly the ones he answers. They are at the top, because the staircase falls. The first step that is stronger than `x` stops the popping, and it is also the step that each popped wrestler had just below him: his nearest stronger wrestler on the left. One sentence, and every line of the loop follows from it.

#### Wrong turns worth seeing

**Wrong turn 1: paying the loser.** It is easy to read "a prize equal to the strength" as the loser's strength. Then the answer is the sum of all strengths minus the biggest, and no order matters at all. For the first sample that gives 16 - 5 = 11, not 21. **Lesson: when a problem seems to have no choice in it, read the statement again; the choice is usually the whole problem.**

**Wrong turn 2: the stronger neighbour.** Writing `max(new top, x)` instead of `min` makes each wrestler lose to the stronger of his two possible beaters. In the first sample the first 1 then costs 4 instead of 3. **Lesson: the greedy picks the cheaper beater; the stack only tells us who the two candidates are.**

**Wrong turn 3: `int` for the total.** The code is right, but the sum passes `2^31 - 1` on big tests. In Java an `int` wraps silently. **Lesson: before writing, multiply the count of terms by the biggest term.**

**Wrong turn 4: the slow scan.** The doubly linked simulation of the greedy is correct, and it is a fine way to check the idea on small rows. But each round searches the whole row for the weakest wrestler, and `n - 1` rounds of a search cost `O(n^2)`. **Lesson: when every step asks "who is the smallest right now?", ask instead "whom will each item meet?". Here a monotonic stack answers that for everyone in one pass.**

#### Why is the stack loop `O(n)`?

The `while` loop sits inside the `for` loop, so at first sight it looks like `O(n^2)`. Use the **cost check** from the revision lesson: each wrestler is pushed exactly once, and popped at most once. Every turn of the `while` loop is one pop. So the total number of turns over the whole run is at most `n`, and the whole algorithm is `O(n)`. The end phase pops each leftover wrestler once more, which is again at most `n`.

#### Hearing the signals

This is a revision problem, so let's name the signals that pointed to the tools, using the table of the lesson.

- "Neighbours", "the loser leaves", "the row closes up": items are removed from the middle and the others keep their order. That is a **linked list**, and the slow simulation uses a doubly linked one.
- "The weakest first", "the weaker of his two neighbours": a greedy order. A greedy needs a proof, and the exchange argument above is the usual one.
- "The nearest stronger one on the left", "the nearest one on the right that is at least as strong": these are the words of the **monotonic stack**. Each wrestler waits on the stack until the one who answers him arrives.
- "A `while` inside a `for`": run the **cost check**. Each item is pushed once and popped once, so it is linear.

Could a queue work instead of the stack? No. When `x` arrives, the wrestlers who lose to him are the **most recent** waiting ones, the ones at the top. The oldest waiting wrestler is the strongest and is the last to be beaten. Newest first is the stack's order.

#### The interval DP on a small row

To trust a greedy, check it against the brute force. Here is the DP table for `s = [1, 2, 3]`. Each cell is `best(i, j)`:

```text
best(0, 0) = 0, best(1, 1) = 0, best(2, 2) = 0
best(0, 1) = max(1, 2) + best(0, 0) + best(1, 1) = 2
best(1, 2) = max(2, 3) + best(1, 1) + best(2, 2) = 3
best(0, 2) = 3 + min( best(0, 0) + best(1, 2), best(0, 1) + best(2, 2) )
           = 3 + min(0 + 3, 2 + 0) = 5
```

The greedy says: the 1 loses to the 2 (prize 2), then the 2 loses to the 3 (prize 3), total 5. The stack says the same: when 2 arrives the 1 is popped with an empty stack below, cost 2; when 3 arrives the 2 is popped, cost 3. Both give 5. We ran this comparison on thousands of random rows of up to 7 wrestlers with strengths from 1 to 5, where ties are common, and the two always agreed. Small values on purpose: ties are where a greedy proof most often breaks.

> **Note:** A heap would also make the greedy fast: keep all wrestlers in a min-heap by (strength, position), pop the weakest, pay the weaker of his current list neighbours, and unlink him. That is `O(n log n)` and passes too. The stack is shorter and linear, but the heap version is a good way to see that the linked list and the greedy were the real ideas.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the stack strictly falling from bottom to top? Yes: we pop every `top ≤ x` before pushing `x`.
- Is the pop condition `<=`, so that equal wrestlers are charged only once and in the right way? Yes.
- Does a popped wrestler pay `min(new top, x)`, and `x` when the stack is empty? Yes.
- Does the end phase charge each leftover top with the one below it, and the bottom nothing? Yes.
- Is the total a 64-bit number? Yes.
- For `n = 1`, the loop pushes one wrestler, the end phase does nothing, and we print 0? Yes.

[[code-tabs]]

The C++ and Java versions keep the stack as a plain array with a `top` index. In Java this avoids `Integer` boxes, which matters with `10^5` pushes. The JavaScript version can keep the total in a normal `Number`, because `10^11` is far below `2^53`.

## Testing / Reflection

Let's watch the code on the first sample. Each wrestler goes on the stack to wait. When a stronger one arrives, the waiting ones lose, each to the cheaper of his two beaters, and at the end the leftover 2 loses to the 5 below it.

[[visual:dangal-dry-run]]

### What is the time complexity?

Each wrestler is pushed once and popped at most once, so the time complexity is `O(n)`. The doubly linked simulation is `O(n^2)`, the heap version is `O(n log n)`, and the interval DP is `O(n^3)`.

### What is the space complexity?

`O(n)` for the stack in the worst case, when the strengths only go down and nobody is popped until the end.

### Interesting observations

- The **order** of the bouts disappeared from the answer. Once we proved the greedy, each wrestler's cost depends only on two nearby wrestlers in the starting row.
- The monotonic stack answers a **previous** question and a **next** question in the same pass: the new top is the previous stronger one, and `x` is the next one at least as strong.
- Ties need a rule. Counting equals on one side only (here the right) is the same trick as in the "sum over all stretches" problems of the monotonic stack chapter.
- The interval DP is the safe tool when you are not sure a greedy is right. Running it against the fast solution on thousands of tiny random rows is how we checked this one.

### Common mistakes

- Paying the loser's strength instead of the winner's.
- Taking the stronger of the two beaters instead of the weaker.
- Counting a tie from both sides, for example by charging a wrestler with an equal neighbour on the left **and** treating equal ones on the right as beaters too.
- Keeping the total in a 32-bit `int`.
- Searching for the weakest wrestler in every round.

### Edge cases our tests check

One wrestler; two wrestlers, equal or not; all wrestlers equal; strengths that only rise or only fall; valleys of equal weak wrestlers between two strong ones; weak wrestlers whose cheaper beater is on the left, and others whose cheaper beater is on the right; rows of `10^5` wrestlers near `10^6`, where the total passes `2^31 - 1`; and big falling rows, where the slow scan runs out of time.

### Interview follow-ups

- "Print one best order of bouts." Record, for each pop, the pair (loser, beater). Playing the losers in the order of their strength (weakest first, leftmost first) is a valid order.
- "What if the prize is the loser's strength?" Then every order costs the same: the sum minus the maximum.
- "What if the wrestlers stand in a circle?" Turn the circle so that a strongest wrestler comes first, add a copy of him at the end, and run the same pass on that row. The two copies fight one extra bout at the end, so subtract his strength once.
- "What if a bout costs the sum of both strengths?" Then the loser's strength is added too, and that part is fixed: add the sum of all strengths minus the maximum to our answer.
- "What if a bout costs the product of the two strengths?" The greedy still says "the weakest fights first", so the same stack works with `mid * min(new top, x)` as the cost.

**Reflection: this problem joined two ideas of the revision. A greedy, proved by an exchange argument on a linked row, said whom each wrestler should lose to; a monotonic stack found those two beaters for everybody in one pass, so the `O(n^2)` search was never needed.**
