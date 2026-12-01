## Problem

**Students stand in a line with heights `h[1..n]`, front to back. In every round, each student who is strictly shorter than the student just in front of them steps out, all at once, and the line closes up. Print the number of rounds in which somebody steps out. One line can have `10^5` students.**

```text
Input              Output
1                  2
7
6 2 3 9 4 4 1
```

Round 1 removes 2, the first 4 and 1. Round 2 removes 3 and the other 4. The line `6 9` is neat, so the answer is 2.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For a "rounds" problem the two questions that matter most are "who is compared with whom inside one round?" and "how many rounds can there be?". The first decides correctness; the second decides whether simply playing the game is fast enough.

Let's break the statement into its **key parts**:

- A student steps out when **strictly shorter** than the student **just in front** in the **current** line. Not the tallest in front, not the original neighbour: the neighbour at the start of this round.
- All students who must step out in a round step out **at the same moment**. Nobody in a round sees the line half-changed.
- **Equal heights stay.** A 4 behind a 4 is fine.
- The front student never steps out: nobody stands in front of them.
- We count the rounds that **remove at least one student**. The final round that removes nobody is not counted.

The "same moment" rule is the one that is easy to get wrong. In `10 3 1 4`, round 1 compares 3 with 10, 1 with 3 and 4 with 1. So 3 and 1 step out together, and 4 stays, even though after 3 and 1 leave, 4 will stand behind 10. That comparison waits for round 2.

Before any logic, let's write the shape of the function we will fill in:

```python
def rounds_to_settle(h):
    # h: heights from the front to the back
    # return: the number of rounds that remove somebody
    ...
```

We don't know the inside yet. But we know the input is one list and the output is one number, and we suspect a stack, because the question "who is the nearest taller student in front of me?" is a previous-greater question.

### Questions about the input

- How many lines of students? **Up to `10^4`**, but all lines together have **at most `10^5`** students.
- Can a line have one student? **Yes.** The answer is 0.
- What are the heights? **Integers from 1 to `10^6`.** No zero, no negatives. Only their order matters, never their size.
- Can heights repeat? **Yes**, and the rule for equal heights matters: equal means stay.
- Is the line sorted in any way? **No.**

> **Note:** The questions are short, but each answer can change the solution. "Can heights repeat?" decides one comparison in our loop: `<=` or `<`. Getting that one character wrong is the most common bug in this problem.

### Questions about the method

- May we simply play the game? **It is correct, but we must count the rounds first.** If a round removes only one student, a line of `10^5` students needs `99999` rounds, and each round walks the whole line.
- Does the order of students inside a round matter? **No.** Everyone compares with the line as it stood when the round began, so we could check them in any order. This is what makes the rounds "parallel".
- Do we need to know which students leave, or only how many rounds? **Only the number of rounds.** That is a strong hint: maybe we can work out each student's round without building the lines at all.

### Questions about the output

- What is the smallest answer? **0**, when the heights never fall from front to back.
- What is the largest answer? Every round that counts removes at least one student, and the front student never leaves, so there are at most **`n − 1`** rounds. For `10^5` students that is `99999`, which fits easily in an `int`.
- One number per line of students, in the input order.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
h = 3 1
round 1: 1 < 3, out               line 3
round 2: nothing                  answer 1
```

**Why this example?** It is the smallest line where something happens: one student, one round.

```text
h = 5 3 3 3 3
round 1: first 3 < 5 out; the other 3s stand behind equal 3s    line 5 3 3 3
round 2: first 3 out                                            line 5 3 3
round 3: first 3 out                                            line 5 3
round 4: 3 out                                                  line 5
answer 4
```

**Why this example?** It shows the tie rule at work. Equal students do not leave together; they leave **one per round**, because each one is protected by the equal student in front of it until that one has gone.

```text
h = 10 1 2 3 4
round 1: 1 < 10 out (2 > 1, 3 > 2, 4 > 3 stay)    line 10 2 3 4
round 2: 2 out                                      line 10 3 4
round 3: 3 out                                      line 10 4
round 4: 4 out                                      line 10
answer 4
```

**Why this example?** This is the worst shape for playing the game: one tall student in front of a rising run. Every round removes only one student, so a line of `n` students needs `n − 1` rounds.

```text
h = 6 2 3 9 4 4 1
round 1: 2 < 6, first 4 < 9, 1 < 4 out; 3 > 2 and 4 = 4 stay    line 6 3 9 4
round 2: 3 < 6, 4 < 9 out                                        line 6 9
answer 2
```

**Why this example?** It is the first sample and mixes everything: several students leaving at once, a student who must wait for the one in front of it (3 waits for 2), and an equal pair (the two 4s).

Let's write down what we notice:

- A student with **nobody strictly taller in front** never steps out. Whoever stands in front of them is never taller, at any time.
- A student with a strictly taller student somewhere in front **does** step out at some round. We will see why.
- Several students can step out in the same round, far apart in the line. So rounds run **in parallel**: the answer is about the longest chain of waiting, not about how many students leave.
- The answer for a whole line is the largest round number of any student.

### Brute force

The statement describes a game, so the most direct solution is to play it. Each round, walk the line once, keep the front student and every student who is not shorter than the one just in front of them (in the current line), and build the next line. Stop when a round keeps everybody.

```python
def rounds_to_settle(h):
    rounds = 0
    while True:
        keep = [h[0]] + [h[i] for i in range(1, len(h)) if not h[i] < h[i - 1]]
        if len(keep) == len(h):
            return rounds
        h = keep
        rounds += 1
```

Notice that the comparison `h[i] < h[i - 1]` uses the **old** list `h`, not `keep`. That is exactly the "all at the same moment" rule: every student in a round compares with the line as it was at the start of the round.

Each round costs `O(n)`. How many rounds? In `10 1 2 3 4` style lines, `n − 1`. So the brute force is **`O(n^2)`** in the worst case: for `10^5` students about `10^10 / 2` steps. Far too slow. Our anti tests have exactly that shape.

The brute force is still useful. It is short and clearly correct, so we use it to check the fast solution on small lines.

What could be faster? Let's go through the usual boxes:

- `O(n log n)`: sorting, or a heap. Sorting destroys the order of the line, and the order is everything here, so sorting does not help.
- `O(n)` with a set or a dictionary: we do not look anything up by value, so these do not help either.
- `O(n)` with a **stack**: one walk from the front to the back, where each student is pushed and popped once. This box fits problems about "the nearest taller (or shorter) student in front", and our rule is exactly about the student just in front.

> **Note:** Don't decide yet which observation will be useful; list them all. Here the useful one is the second: a student leaves only because of some strictly taller student in front. The stack is the tool that finds that student.

### Optimal

We want each student's round directly, without playing the game. Call it `round(x)`, with `round(x) = 0` for a student who never leaves.

Take a student `x` who has a strictly taller student somewhere in front. Let `p` be the **nearest** such student in front of `x`. Every student strictly between `p` and `x` is **not taller than `x`**, because `p` is the nearest strictly taller one.

**Claim:** `round(x) = 1 + max(round(y) for y between p and x)`, with the max of nothing being 0.

Let's check it on `6 2 3 9 4 4 1`. For 3, `p = 6`, the only student between is 2 with round 1, so `round(3) = 2`. For the second 4, `p = 9`, between is the first 4 with round 1, so 2. For 1, `p` is the second 4, nothing between, so 1. For 9, nobody taller in front: 0. The largest is 2. Correct.

Why is the claim true? Two halves.

**`x` does not leave before round `m + 1`**, where `m` is that max. In each round `j ≤ m`, at least one student between `p` and `x` is still in the line at the start of the round (the one whose round is `m` leaves only in round `m`). The student just in front of `x` is the nearest one still standing, so it is one of those in between, and it is not taller than `x`. So `x` stays.

**`x` does leave in round `m + 1`.** At the start of that round, everyone between `p` and `x` has gone. Let `y` be the student now just in front of `x`. If `y = p`, then `y` is taller and `x` leaves. If `p` has already gone, then when `p` left, the student just in front of `p` was taller than `p`, so taller than `x`. If that student has also gone, the one just in front of them was taller still, and so on. Follow this chain towards the front: it can only end at a student who is still standing, and every height on it is bigger than `x`. That student is the first one standing in front of the gap, so it is `y`. So `y` is taller than `x`, and `x` leaves.

> **Note:** "Students leave in parallel" is why the formula uses a **max** and not a **sum** or a **count**. Whenever a problem has rounds where many things happen at once, look for a max over the things you have to wait for.

**Wrong turn.** A first guess that many people make: "`x` waits for every student between `p` and `x`, so `round(x)` is the number of students between them, plus 1". On `10 1 2 3 4` this works: for 4, three students between, round 4. **But it is wrong on `10 3 1 4`.** For 4, `p = 10`, two students between (3 and 1), so the guess says round 3. Play the game: round 1 removes 3 and 1 together, round 2 removes 4. The answer is 2. The students between leave in parallel, not one after another. **Lesson: in a parallel process, the waiting time is the longest chain, not the number of things you wait for.**

Now we need, for each `x` from the front to the back, two things: the nearest strictly taller student `p` in front, and the largest round among the students between `p` and `x`. Finding `p` is the "previous greater" question of this chapter, and a stack answers it. The surprise is that the same stack also gives the max.

Walk from the front. Keep a stack of students, each with its round. For the new student `x`:

1. Start with `r = 0`.
2. While the top of the stack is **not taller than `x`** (height `≤ x`), take `r = max(r, round of top)` and pop it.
3. If the stack is now empty, nobody in front is taller: `round(x) = 0`. Otherwise the top is `p`, and `round(x) = r + 1`.
4. Push `x` with its round.

The heights on the stack strictly fall from bottom to top, because every push comes after popping everything not taller.

Why is the max over the **popped** students the same as the max over **all** students between `p` and `x`? Some students between them were already popped earlier, by a later student `z` (still between `p` and `x`) that was not shorter. That `z` has `p` as a taller student in front, so `round(z) = 1 + max(...)` is **bigger** than the round of everyone it popped. And `z` itself is either still on the stack now, or was popped by someone with an even bigger round. So the student with the largest round between `p` and `x` is always still on the stack when `x` arrives, and our loop sees it.

Here is the walk on `6 2 3 9 4 4 1`. The stack is written bottom to top as `height(round)`.

```text
x   popped (rounds)     r   stack empty?   round(x)   stack after
6   -                   0   yes            0          6(0)
2   -                   0   no, top 6      1          6(0) 2(1)
3   2(1)                1   no, top 6      2          6(0) 3(2)
9   3(2), 6(0)          2   yes            0          9(0)
4   -                   0   no, top 9      1          9(0) 4(1)
4   4(1)                1   no, top 9      2          9(0) 4(2)
1   -                   0   no, top 4      1          9(0) 4(2) 1(1)
largest round = 2
```

Look at the second 4. It pops the first 4 because `4 <= 4`: an equal student in front does not stop `x`, it only makes `x` wait. If we popped only strictly shorter students, the first 4 would stay on top, the loop would treat it as `p`, and the second 4 would get round `0 + 1 = 1`. But in the real game it leaves in round 2. **The comparison must be `<=`.**

Look at 9 too. It pops everything, the stack becomes empty, and its round is 0, not `2 + 1`. A student with nobody taller in front never leaves, however many students it popped.

Let's also run the two small examples that caused trouble, so we see the tie rule and the parallel rule inside the stack.

```text
h = 5 3 3 3 3
x   popped (rounds)   r   round(x)   stack after
5   -                 0   0          5(0)
3   -                 0   1          5(0) 3(1)
3   3(1)              1   2          5(0) 3(2)
3   3(2)              2   3          5(0) 3(3)
3   3(3)              3   4          5(0) 3(4)
largest round = 4

h = 10 3 1 4
x   popped (rounds)   r   round(x)   stack after
10  -                 0   0          10(0)
3   -                 0   1          10(0) 3(1)
1   -                 0   1          10(0) 3(1) 1(1)
4   1(1), 3(1)        1   2          10(0) 4(2)
largest round = 2
```

In the first walk every 3 pops the 3 in front of it and adds one round: equal students form a queue, one leaves per round. In the second walk, 4 pops two students, 1 and 3, both with round 1. The loop keeps the **max** of their rounds, 1, not their count, 2. So `round(4) = 2`, which is what the game gives. The wrong guess from above would have said 3.

One more case is worth a look: `p` itself may leave before `x`. In `10 3 1 2`, the nearest taller student in front of 2 is 3, and the 3 leaves in round 1, so after round 1 the 2 does stand behind 10. Our claim does not care: it says 2 waits for the students between itself and 3, and then leaves. Whether `p` is still there or a taller student further in front has taken its place does not change the round, as the chain argument showed.

Pseudocode:

```text
best = 0
stack = empty                       # pairs (height, round), heights strictly falling
for x in h, front to back:
    r = 0
    while stack not empty and top.height <= x:
        r = max(r, top.round)
        pop
    if stack empty: r = 0 else: r = r + 1
    push (x, r)
    best = max(best, r)
return best
```

Each student is pushed once and popped at most once, so the whole walk is **`O(n)`**, no matter how the heights look.

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is `r` reset to 0 for every new student? Yes, at the top of the loop.
- Does the pop loop use `<=`, so equal heights are popped? Yes.
- Does the loop take the max of the popped rounds **before** popping? Yes, read the round, then pop.
- After the loop, is an empty stack turned into round 0, not `r + 1`? Yes.
- Is the answer the largest round over all students, starting from 0? Yes.
- Is the stack cleared between lines of students? Yes: in our code each call of `roundsToSettle` makes a new stack.
- Do we read `n` and then exactly `n` heights for each line? Yes.

We keep two parallel arrays, `st_h` for heights and `st_r` for rounds, instead of a stack of pairs. It is the same idea, and in Java and C it means plain `int[]` arrays with a `top` index, as in the lesson.

[[code-tabs]]

The code is short: one loop, one inner loop. The work was in the claim and in the reason the stack keeps the right max.

> **Note:** In C++ and Java the stack never needs more than `n` cells, so we can make it `int[n]` once and move a `top` index. That avoids growing a list and is the "int[] stack with top" from the lesson.

## Testing / Reflection

Let's watch the code on the first sample: every pop with the max round so far, and the round each student gets.

[[visual:step-out-rounds-dry-run]]

### What is the time complexity?

Every student is pushed once and popped at most once. The inner `while` loop can run many times for one student, but over the whole line it runs at most `n` times in total. So the time complexity is **`O(n)`** per line and `O(10^5)` for the whole input.

```text
method                    one line of 10^5 students
play the rounds           up to about 5 * 10^9 steps (ramp line)
stack of rounds           about 2 * 10^5 steps
```

### What is the space complexity?

`O(n)`: the stack can hold every student, for example in a falling line `9 8 7 6 ...` where nobody is ever popped.

### Interesting observations

- The answer depends only on the order of heights, not their values. `6 2 3 9` and `60 20 30 90` give the same rounds.
- A falling line `9 8 7 ...` finishes in **one** round: everyone except the front student is strictly shorter than their neighbour. A rising line finishes in **zero** rounds. The slowest lines are a tall student in front of a long rising run, or a long run of equal heights behind a tall student.
- The stack gives two answers in one pass: the nearest strictly taller student `p` (the top after popping) and the longest wait (the max of popped rounds). Carrying an extra number with each stack entry is a common way to make a monotonic stack do more.
- Students that the stack pops are not "finished": they still leave in their own round. The stack only forgets them because a later student who is not shorter now stands between them and everybody behind. Anything behind will have to wait at least as long for that later student.
- The proof of the claim uses a chain: a student who left was shorter than the student in front at that time, who was shorter than the one in front of them, and so on. This chain idea also explains why the front student and every "prefix maximum" student never leave.

### Common mistakes

- Popping only strictly shorter students (`<` instead of `<=`). Equal students then look like a taller `p`, and a run like `5 3 3 3 3` prints 1 instead of 4.
- Always using `r + 1`, even when the stack is empty. Then a student with nobody taller in front gets a round, and a rising line like `1 2` prints 1 instead of 0.
- Counting the students between `p` and `x` instead of taking the max of their rounds. `10 3 1 4` prints 3 instead of 2.
- Comparing with the line after removals inside the same round when simulating. In `10 3 1 4` that would remove 4 in round 1 as well, because after 3 and 1 go it stands behind 10.
- Playing the rounds: correct, but `O(n^2)` on a ramp line, about `5 · 10^9` steps.
- Forgetting to start a new stack for every line of students.

How sure can we be? The claim has a proof, but the code can still have a slip. A cheap **stress test** catches it: make thousands of random lines of up to 10 students with heights from 1 to 3 (small heights give many ties), run the brute force and the stack on each, and compare. Heights from 1 to 3 matter: with large random heights, ties almost never happen, and the `<` bug would survive. Our `random_small` tests are built the same way.

### Edge cases our tests check

One student, two students in both orders, all heights equal, rising and falling lines, a run of equal heights behind a taller student (one per round), two equal tall students with rising runs behind them, short students between equal tall ones, a student who waits for several others, the heights 1 and `10^6`, `10^4` short lines, and lines of `10^5` students where playing the rounds needs `99999` rounds and runs out of time.

### Interview follow-ups

- "Print the round in which each student leaves." The stack already computes `round(x)` for every student; just store it in an array instead of only keeping the max.
- "What if a student leaves when **shorter or equal** to the one in front?" Then equal heights also leave, so pop only strictly shorter students (`<`), and the tie example `5 3 3 3 3` finishes in 1 round.
- "What if students leave when strictly **taller** than the one in front?" Turn every comparison around: the stack keeps heights strictly rising, and the nearest strictly shorter student plays the role of `p`.
- "Which student leaves last?" Any student whose round equals the answer. Several students can share it: in `6 2 3 9 4 4 1` both 3 and the second 4 leave in round 2. Keep the index together with `best` if the first one is wanted.
- "How many students are left at the end?" Exactly the students with round 0: those with nobody strictly taller in front. That is the number of "prefix maximum" students (counting equal ones), found in one pass even without a stack.
- "After the game, the warden adds one new student at the back, again and again. Answer after each new student." The stack walk already works one student at a time from the front to the back, so each new student is one more step of the same loop: the answer is the running `best`. A new student never changes the rounds of the students in front, because the rule only looks forward.

**Reflection links a new idea to an old one: the previous greater element from the lesson found each student's nearest taller neighbour in front, and carrying one extra number, the round, on every stack entry turned a slow game of rounds into one pass, because students between `p` and `x` leave in parallel and only the longest of their waits matters.**
