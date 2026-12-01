## Problem

**`n` students share one washing machine in round robin: each turn is at most `s` minutes, and an unfinished student goes to the back. With `s` and every `p_i` up to `10^9`, print when each student finishes, without playing every turn.**

```text
Input    Output
3 2      18
9 6 3    15
         11
```

Turns of 2 minutes go to students 1, 2, 3, 1, 2, 3, … Student 3 needs only 3 minutes and leaves first, at minute 11. Student 1 needs the most and finishes last, at minute 18, the total of all the washing.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. For any simulation, ask: "how many steps will the simulation take?" Here a step is a turn, and with 1-minute turns and `10^9` minutes per student the answer is in the trillions. The lesson's habit "let time jump" is not a nice extra here; it is the whole problem.

Let's break the statement into its **key parts**:

- The line is a **queue**, and the machine works in **round robin**: front student washes for `min(s, left)` minutes, then leaves or goes to the back.
- Everyone is in line at minute **0**, in order `1, …, n`. Nobody new arrives.
- A turn ends **as soon as** the washing is done; the next student starts at that minute.
- We print each student's **finish minute**, in the original order.
- Up to `2000` students, but `s` and `p_i` up to `10^9`.

Before any logic, let's write the shape of the function we will fill in:

```cpp
// p[i] = minutes student i needs, s = minutes per turn.
// Returns the minute when each student finishes.
vector<long long> finishTimes(const vector<long long>& p, long long s);
```

We don't know every line yet. But we know the answer for one student is just a number, and that the clock only moves forward.

### Questions about the input

- Can `s` be bigger than every `p_i`? **Yes.** Then everyone finishes in their first turn, and the answers are running totals.
- Can `p_i` be an exact multiple of `s`? **Yes.** Then that student's last turn is a full turn. Keep this case in mind.
- Can all `p_i` be equal? **Yes.** Then they all finish in the same round, one turn apart.

### Questions about the speed

- How many turns can there be? **Up to about `2000 · 10^9 = 2 · 10^12`** when `s = 1`.
- How many students can finish in one round? **Any number from 0 to all of them.**
- How many rounds have at least one student finishing? **At most `n`**, because each such round removes at least one student.

### Questions about the rounds

- What is a **round**? One turn for every student who is in line when the round starts. A student who finishes leaves in the middle of a round, and the round goes on with the others.
- Does the order of the line ever change, apart from students leaving? **No.** Everyone who stays goes to the back in turn, so after a full round the order is the same as before.
- Is the machine ever idle? **No.** Someone is always washing until the last student is done.

### Questions about the output

- How big can a finish time be? **Up to the sum of all `p_i`**, about `2 · 10^12`. Use `long long` / `long`.
- In which order do we print? **Student 1 first**, not in the order they finish.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
s = 4, p = 1 2 3   ->  1, 3, 6
```

**Why this example?** Every student fits in one turn. The answers are the running totals `1`, `1 + 2`, `1 + 2 + 3`. A good first check for any formula.

```text
s = 2, p = 7 7 7 7 7   ->  31, 32, 33, 34, 35
```

**Why this example?** All five need 4 turns: three full ones and a last turn of 1 minute. The first three rounds take `5 · 2 = 10` minutes each, so round 4 starts at minute 30, and the students finish at 31, 32, 33, 34 and 35. Most of the time nobody finishes, and the order of the line never changes.

```text
s = 5, p = 5 10 15 20   ->  5, 25, 40, 50
```

**Why this example?** Every `p` is an exact multiple of `s`. Student 2 needs exactly 2 turns, and both are full. In round 1 everyone washes 5 minutes (student 1 finishes at 5); in round 2 students 2, 3, 4 wash 5 each, so student 2 finishes at `20 + 5 = 25`. Exact multiples are where off-by-one mistakes in the jump hide.

We will use the first sample for the hand run: it has a round that can be skipped, a round in which a student finishes, and a final skip for the last student alone.

Some observations:

- In a round where **nobody finishes**, each of the `m` students in line washes exactly `s` minutes and goes to the back. The round takes `m · s` minutes, and afterwards the line is in **the same order**.
- So several such rounds in a row can be done **at once**: add `k · s · m` to the clock and take `k · s` from every student's minutes left.
- How many rounds can we skip safely? A student with `left` minutes does not finish in the next `k` rounds as long as `left > k · s`, that is `k ≤ (left - 1) / s` (integer division). For the whole line, `k = min over the line of (left - 1) / s`.
- After skipping `k` rounds, at least one student (the one who gave the minimum) has `left ≤ s`, so they finish in the **next** round. That round we play turn by turn, with the queue.

### A closer look at `(left - 1) // s`

The number of full rounds we may skip for one student is "how many of their turns are full and **not** their last one". Let's check it with `s = 2`:

```text
left   turns needed   full turns that are not the last   (left - 1) // 2
1      1              0                                   0
2      1              0                                   0
3      2              1                                   1
4      2              1                                   1
5      3              2                                   2
```

With `left = 2` the student needs one turn, a full one, and it is the last: we may skip nothing, and `(2 - 1) // 2 = 0` agrees. With `left = 4`, two full turns, and only the first may be skipped: `(4 - 1) // 2 = 1`. The plain `left // 2` would say 1 for `left = 2` and 2 for `left = 4`, both one too many exactly when `left` is a multiple of `s`. That is the off-by-one behind the first wrong turn below.

### Brute force

The most direct idea simulates every turn:

```python
t = 0
while line:
    i, left = line.popleft()
    use = min(s, left)
    t += use
    if left == use:
        fin[i] = t
    else:
        line.append((i, left - use))
```

It is exactly the rule of the statement, and it is correct. But the number of turns is the sum of `ceil(p_i / s)`. With `s = 1` and `p_i` near `10^9` for 2000 students, that is about `2 · 10^12` turns, and with `s` up to 3 still about `10^12`. Even a fast C++ loop needs hours. Our anti tests are exactly like this.

### Optimal

Combine the queue with time jumps. Repeat while the line is not empty:

1. Let `m` be the number of students in line. Compute `k = min((left - 1) // s)` over the line.
2. **Jump**: `t += k · s · m`. Every student has now used `k · s` more minutes, and the order is unchanged.
3. **Play one real round**: pop each of the `m` students once. Take `k · s` from their `left`, wash `use = min(s, left)`, add `use` to `t`. If `left == use`, the student finishes at `t`; otherwise push `(i, left - use)` to the back.

```python
def finish_times(p, s):
    n = len(p)
    fin = [0] * n
    line = deque((i, p[i]) for i in range(n))
    t = 0
    while line:
        m = len(line)
        k = min((left - 1) // s for _, left in line)
        t += k * s * m
        for _ in range(m):
            i, left = line.popleft()
            left -= k * s
            use = min(s, left)
            t += use
            if left == use:
                fin[i] = t
            else:
                line.append((i, left - use))
    return fin
```

We subtract `k · s` while popping, instead of in a separate loop, because every student is popped exactly once in the real round anyway.

Let's run it by hand on the first sample, `s = 2`, `p = 9 6 3`, from index 0:

```text
line (student, left)        m  k = min((left-1)//2)       jump: t += k*2*m   real round                              t after
(1,9) (2,6) (3,3)           3  min(4, 2, 1) = 1           t = 6              1: left 7, use 2, t=8, back (1,5)
                                                                             2: left 4, use 2, t=10, back (2,2)
                                                                             3: left 1, use 1, t=11, FINISH 11       11
(1,5) (2,2)                 2  min(2, 0) = 0              t = 11             1: left 5, use 2, t=13, back (1,3)
                                                                             2: left 2, use 2, t=15, FINISH 15       15
(1,3)                       1  min(1) = 1                 t = 17             1: left 1, use 1, t=18, FINISH 18       18
```

Three loops of the `while`, each ending with at least one student done. The skipped rounds are the first round (minutes 0 to 6) and student 1's turn from minute 15 to 17. Play it out turn by turn and you get the same numbers: `18`, `15`, `11`.

> **Note:** The skip never changes the order of the line, because in a full round everyone goes to the back in turn. That is why we can skip rounds without touching the queue at all, and only play the round in which something changes.

Now the second sample: `s = 1`, three students needing `10^9` minutes each. `k = (10^9 - 1) // 1 = 999999999`, so the first jump adds `999999999 · 1 · 3 = 2999999997` minutes. In the real round every student has 1 minute left: they finish at 2999999998, 2999999999 and 3000000000. One jump and one round, instead of three billion turns.

For comparison, here are the first turns of the same sample played one by one:

```text
turn  student  left before  washes  clock after
1     1        9            2       2
2     2        6            2       4
3     3        3            2       6      <- end of round 1: nobody finished
4     1        7            2       8
5     2        4            2       10
6     3        1            1       11     <- student 3 finishes
7     1        5            2       13
8     2        2            2       15     <- student 2 finishes
9     1        3            2       17
10    1        1            1       18     <- student 1 finishes
```

Turns 1 to 3 are exactly the round our first jump skips, and turn 9 is the round of one turn that the last jump skips. Everything else is a real round. With large numbers, almost all turns look like turns 1 to 3, and the jumps remove them all.

**Why is the jump safe?** For every student in line, `k ≤ (left - 1) // s`, so `k · s ≤ left - 1 < left`: after `k` full rounds every student still has at least 1 minute left. So nobody finishes during the skipped rounds, every turn in them is a full `s` minutes, and the order is unchanged. The real round then starts from exactly the state that playing the turns one by one would reach.

**Why does the loop end quickly?** Let `j` be a student with the smallest `(left - 1) // s`. After the jump, `j` has `left - k · s` minutes left, and since `k = (left - 1) // s`, this is between 1 and `s`. So `j` finishes in the real round. Every loop removes at least one student, so there are at most `n` loops, and loop number `r` costs `O(m) ≤ O(n - r + 1)`. In total at most `n + (n - 1) + … + 1 = n(n + 1) / 2`, about `2 · 10^6` steps for `n = 2000`.

### Another view: a direct formula

There is a second way to the same answers, without simulating. Student `i` needs `r_i = ceil(p_i / s)` turns and finishes in round `r_i`. At the moment `i` finishes:

- every student `j` at or before `i` in the line has had `r_i` turns (or finished earlier), so has used `min(p_j, r_i · s)` minutes;
- every student `j` after `i` has had `r_i - 1` turns, so has used `min(p_j, (r_i - 1) · s)` minutes.

The finish time is the sum of all of that. On the first sample, student 3 has `r = 2`: `min(9, 4) + min(6, 4) + min(3, 4) = 4 + 4 + 3 = 11`. Student 2 has `r = 3`: students 1 and 2 have used `min(9, 6) + min(6, 6) = 12`, and student 3, after student 2 in line, has used `min(3, 4) = 3`, so 15. Student 1 has `r = 5` and is first in line, so students 2 and 3 come after it and have used `min(6, 8) + min(3, 8) = 9`, and student 1 itself has used `min(9, 10) = 9`: 18. This formula is a great check, and our brute force uses it. It also leads to an `O(n log n)` solution with sorting and prefix sums, but for `n ≤ 2000` the queue with jumps is simpler to get right.

**Why not always use the formula?** It is shorter, but it hides the process: to trust it you must believe the two "at the moment `i` finishes" claims, and those claims are exactly what the queue simulation shows. In an interview, the queue with jumps is easier to explain step by step, and the formula makes a strong second answer, or a check, as we use it. When `n` is much larger, say `2 · 10^5`, the formula with sorting is the way to go: sort the students by `r_i`, and use prefix sums of `p` over the students with smaller `r`, plus counts of the others. That is a later topic.

### Wrong turns

A wrong turn worth seeing: skip `min(left // s)` rounds, without the `- 1`.

```python
k = min(left // s for _, left in line)   # wrong here
```

Take `s = 5` and `p = 5 10 15 20`. Every `left // s` is at least 1, so `k = 1`, and the jump adds `1 · 5 · 4 = 20` minutes. But student 1 needed exactly 5 minutes: they finished at minute 5, **inside** the skipped round. After the jump they have `left = 0`, and the code records them in the real round at minute 20, when their 0-minute "turn" comes. The correct answer is 5. **Lesson: `k` must leave every student at least one minute, so that nobody finishes in a skipped round. `(left - 1) // s` is "the number of full turns that are not the last one".**

A second wrong turn: take `k` from the student at the front only. If the front student needs many turns but someone behind needs few, the jump skips past that student's finish, their `left` becomes negative, and the clock goes wrong. The minimum must be over the **whole** line.

A third: an `int` clock. The second sample already ends at 3000000000, beyond `2147483647`. In Java the wrapped clock turns negative and every later answer is wrong, while in C and C++ signed overflow is undefined behaviour; either way, use 64 bits from the start.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is `k` the minimum of `(left - 1) // s` over **every** student in line? Yes.
- Does the jump add `k · s · m`, with `m` the number of students **now** in line? Yes.
- In the real round, is each student popped exactly once, with `k · s` taken off first? Yes, a `for` loop of `m` steps.
- Does a student finish when `left == use`, that is `left ≤ s`? Yes.
- Is everything 64-bit? Yes. `k · s < 10^9` and `m ≤ 2000`, so `k · s · m < 2 · 10^12`, and `t` stays below the sum of all `p_i`.

A few notes on the languages:

- **C++**: `queue<pair<int, long long>>`. To compute `k` we pop and push every element once, which leaves the queue unchanged; a `deque` with a loop over it works too.
- **Java and C**: two parallel ring arrays, `who` and `left`, of `n + 1` slots, with `head` and `size`. The minimum is a loop over `size` slots from `head`.
- **JavaScript**: two plain arrays per round, rebuilt for the next round; all numbers stay below `2^53`, so they are exact.
- **Python**: a `deque` of tuples, as in the code above.

A small detail about the jump in C, C++ and Java: compute `k * s` first, which is below `10^9`, and then multiply by `m`. All three are 64-bit, so there is no overflow either way, but keeping each step small is a good habit. In JavaScript, `k * s * m` is below `2 · 10^12`, which a double holds exactly.

[[code-tabs]]

Notice how short this part is. The real work was in thinking: in seeing that a full round changes nothing but the clock, and in finding the exact number of rounds that are safe to skip.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each loop first jumps over the rounds in which nobody can finish, then plays one real round on the queue.

[[visual:washing-turns-dry-run]]

### What is the time complexity?

At most `n` loops, and each costs `O(m)` for the minimum and `O(m)` for the real round, where `m ≤ n` is the size of the line. So the time complexity is `O(n^2)` in the worst case, about `4 · 10^6` simple steps for `n = 2000`. It does **not** depend on `s` or on the size of `p_i` at all.

| version | depends on | worst test |
|---|---|---|
| every turn | the number of turns, `sum of ceil(p_i / s)` | about `2 · 10^12` turns |
| queue with jumps | the number of students | about `4 · 10^6` steps |
| direct formula | the number of students | about `4 · 10^6` steps |

The worst case for the jumps is when every student needs a different number of turns: then exactly one student finishes per loop. Our tests include that case too.

Let's count the anti test for the turn-by-turn idea: 2000 students, `s` between 1 and 3, every `p` between `5 · 10^8` and `10^9`. That is at least `2000 · 5 · 10^8 / 3 ≈ 3 · 10^11` turns, and up to `1.5 · 10^12`. At about `10^9` simple steps per second, that is several minutes at best. The queue with jumps needs at most 2000 loops and a few million steps, whatever the numbers are.

### What is the space complexity?

The queue holds at most `n` students, and the answer array has `n` numbers: `O(n)`.

### Interesting observations

- The last student to finish always finishes at `p_1 + p_2 + … + p_n`, because the machine is never idle. That is a free check on every test: in the first sample `9 + 6 + 3 = 18`, and in the second `3 · 10^9`.
- The first student to finish is the one with the fewest turns, and among those, the one nearest the front. Their finish time is easy too: the turns of everyone before them in the last round, plus all the full rounds before it.
- Students who need the same number of turns finish in the same round, in line order, one after another.
- The jump is the lesson's "let time jump" habit, in a stronger form: instead of jumping to the next arrival, we jump to the next round in which something changes.
- `k` is 0 whenever someone in line needs at most `s` minutes. Then the "jump" adds nothing, and the loop is a plain round. The code does not need a special case for that.
- The answers are not sorted by student number. A student far back in line can finish long before student 1, as student 3 does in the first sample. Only students who need the same number of turns keep the line order among themselves.

### How to test your own code

Before you submit, try these small cases by hand:

- `s = 4`, `p = 1 2 3`: must print `1, 3, 6`.
- `s = 5`, `p = 5 10 15 20`: must print `5, 25, 40, 50`.
- `s = 2`, `p = 7 7 7 7 7`: must print `31, 32, 33, 34, 35`.
- `s = 1`, `p = 1000000000 1000000000`: must print `1999999999` and `2000000000`.

### Where this shows up for real

An operating system shares one processor among many programs in exactly this way: each program runs for a short time slice and goes to the back of the ready queue. When a scheduler wants to predict when a set of long jobs will finish, it does not replay every slice; it reasons in rounds, like our jump. The same reasoning answers "when will my download finish" when a network link is shared fairly among several downloads: every active download gets an equal share until the smallest one completes, and then the others speed up.

### Common mistakes

- Playing every turn: correct but hopeless for large `p`.
- `left // s` instead of `(left - 1) // s` in the jump.
- Taking `k` from one student instead of the minimum over the line.
- Forgetting to subtract `k · s` from the students in the real round.
- Using the number of students at the start instead of the number in line now.
- An `int` clock, or an `int` for `k · s · m`.
- Printing the answers in finishing order instead of student order.
- A `while` loop that computes `k` but then plays every remaining turn of every student, instead of one real round: correct again, and slow again.

### Edge cases our tests check

One student, a slot bigger than every `p`, `p` equal to `s`, every `p` a multiple of `s`, all students equal, a short job between two long ones, a huge jump followed by one round, one student leaving in every round, the largest `s` and `p`, and anti tests with `s` of 1 to 3 and `p` near `10^9` for 2000 students.

### Reading the loop as a story

It helps to say the loop in plain words, as you would to a friend at the hostel: "Look at everyone in line. Find the person who will finish soonest, counted in rounds. Every round before that one is boring: everyone washes `s` minutes and goes to the back, so add those minutes in one go. Then watch one round carefully, turn by turn, because in it at least one person leaves. Repeat with whoever is still in line." If you can tell it like this, you can write it, and you can also see why it ends: the line gets shorter every time.

### Interview follow-ups

- "Students arrive at different times, as in the print shop of the lesson." Then a jump must also stop at the next arrival: `k` is limited by how many full rounds fit before it.
- "Each student has her own slot length." The jump still works, with `k = min((left_j - 1) // s_j)` and a round taking the sum of all slots.
- "How many turns does the machine run in total?" Count them without playing them: student `i` takes `ceil(p_i / s)` turns, so the total is the sum of those, which you can add while the loop runs.
- "Print the order in which the students finish." Record each finish as it happens in the real rounds; that list is already the finishing order.

**Reflection: round robin is a queue, but a queue of turns can be astronomically long. The trick is to notice when nothing changes, a full round in which nobody finishes, and to jump over all such rounds at once; then only the rounds in which someone leaves are played, and there are at most `n` of them.**
