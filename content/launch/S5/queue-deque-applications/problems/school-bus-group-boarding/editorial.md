## Problem

**Groups wait in a line and never split. Each bus takes groups from the front while the whole front group fits, and leaves at the first group that does not fit. Print the students on each bus and the groups left at the end.**

```text
Input          Output
5 3            6
4 2 5 3 1      0
6 4 10         9
               0
```

The second bus has 4 seats. The group of 5 at the front does not fit, so the bus leaves empty, even though the groups of 3 and 1 behind it would fit.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. The question that decides this problem is: "if the front group does not fit, may a smaller group behind it board?" Here the answer is **no**. That one rule turns a hard packing puzzle into a simple queue.

Let's break the statement into its **key parts**:

- The line is a **queue**: groups board in line order.
- A group is **all or nothing**.
- A bus takes groups **while the front group fits**.
- The first group that **does not fit stops** the bus. No skipping.
- "Fits" means size `≤` seats left; an **exact fit** boards.
- Print each bus's count, then the number of **groups** (not students) left.
- Counts can pass `2^31`.

Before any logic, let's write the shape of the functions we will fill in:

```cpp
queue<long long> groups;            // the line: group sizes, front first

long long boardBus(long long c);    // students who got on this bus
int groupsLeft();                   // groups still waiting
```

We don't know every line yet. But we see that each bus only needs the **front** of the line, and that the line only ever loses groups from its front.

### Questions about the input

- Can a group be bigger than every bus? **Yes.** Then it blocks the line for good, and every later bus leaves empty.
- Can a bus be bigger than all the groups together? **Yes.** Seats go up to `10^14`. It takes everyone, and later buses find an empty line.
- How many groups and buses? **Up to `25000` each.**

### Questions about the rule

- Does a bus wait for more groups to come? **No.** All groups are in the line from the start, and a bus leaves as soon as the front group does not fit.
- Do the empty seats of one bus carry over to the next? **No.** Each bus starts with its own `c` seats.
- Can a group get on a later bus after it was blocked? **Yes**, as soon as a bus with enough free seats reaches it.

### Questions about the output

- What does a bus print if nobody boards? **0.**
- Is the last line students or groups? **Groups.**
- Can one bus's count pass `2147483647`? **Yes**: three groups of `10^9` already give `3 · 10^9`.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
groups 50 1 1 1,  buses 10 10 60   ->  0, 0, 53, left 0
```

**Why this example?** The group of 50 is at the front. The first two buses have only 10 seats, so they leave empty, even with three groups of 1 waiting behind. The third bus takes everyone. This is the **no-skipping** rule in its plainest form.

```text
groups 2 2 2,  buses 2 2 2   ->  2, 2, 2, left 0
```

**Why this example?** Every bus is filled **exactly** by one group. If "fits" were `<` instead of `≤`, every group would be left behind.

```text
groups 3 3 3 3 3,  buses 8 8   ->  6, 6, left 1
```

**Why this example?** After two groups of 3, a bus has 2 seats left. The next group of 3 does not fit, so 2 seats stay empty. The bus does not wait to fill up; it leaves.

We will use the first sample for the hand run: it has an exact fit, a blocked bus and a bus that takes the rest.

Some observations:

- A bus only ever looks at the **front** group. If it fits, it boards and the next group becomes the front. If not, the bus is done.
- Groups leave the line only from the front, and never come back. That is a queue.
- Each group boards **at most once** in the whole run.

### Why the rule makes the problem easy

Suppose for a moment that skipping were allowed and we wanted to fill each bus as much as possible. Then for every bus we would have to choose a set of groups with the largest total that fits, which is the famous knapsack problem: no simple fast method is known for it in general. The rule of the line removes every choice. For each bus there is exactly one thing to check, "does the front group fit?", and the answer decides everything. When a problem looks like it needs a clever search, read the rules again: often one sentence takes the choice away.

### What the state looks like

At any moment the whole state of the simulation is the list of waiting groups, in order. A bus never changes the order; it only removes some groups from the front. So after each bus, the waiting groups are a **suffix** of the original line: groups `k, k + 1, …, n - 1` for some `k`. That is why C and JavaScript can store the line as the original array plus one number, `head = k`. Nothing else ever changes.

### Brute force

The most direct idea is a Python list with `pop(0)`:

```python
for c in buses:
    seats, boarded = c, 0
    while line and line[0] <= seats:
        seats -= line[0]
        boarded += line.pop(0)
    print(boarded)
print(len(line))
```

The rule is exactly right. The only problem is `line.pop(0)`: it removes the first item and shifts all the others. With `25000` groups and many small groups boarding, the shifting costs up to `25000` steps per pop, about `3 · 10^8` in total. It passes small tests and is our brute force.

### Optimal

Same rule, but with a real queue, so that removing the front is `O(1)`:

- Keep `groups` as a queue (`deque` in Python, `queue` in C++, `ArrayDeque` in Java, or an array with a `head` index in C and JavaScript).
- **`boardBus(c)`**: set `seats = c` and `boarded = 0`. While the queue is not empty and its front is `≤ seats`: pop the front `g`, do `seats -= g` and `boarded += g`. Return `boarded`.
- **`groupsLeft()`**: the size of the queue.

```python
def board_bus(c):
    seats = c
    boarded = 0
    while groups and groups[0] <= seats:
        g = groups.popleft()
        seats -= g
        boarded += g
    return boarded
```

Let's run it by hand on the first sample, from index 0:

```text
bus  c   line before        boards            seats left  boarded
0    6   [4, 2, 5, 3, 1]    4 (6-4=2), 2 (2-2=0)   0          6     front 5 > 0: leave
1    4   [5, 3, 1]          -                      4          0     front 5 > 4: leave
2    10  [5, 3, 1]          5 (5), 3 (2), 1 (1)    1          9     line empty: leave
end      []                                                         groups left: 0
```

Bus 0 is filled exactly: the group of 2 needs 2 seats and 2 are left, so it boards. Bus 1 sees only the group of 5 and leaves at once. Bus 2 takes the rest and leaves 1 seat empty. The output is `6`, `0`, `9`, `0`.

Now the second sample. The first bus has `3000000000` seats and takes three groups of `1000000000`: `3000000000` students. The group of 7 is left, then the bus of 5 seats cannot take it, prints 0, and 1 group is left. The count `3000000000` is bigger than `2147483647`, so `boarded` must be `long long` / `long`.

> **Note:** The loop inside a loop looks like `O(n · m)`, but it is not. Every time the inner loop runs a step, one group leaves the line for good. So over **all** buses together the inner loop runs at most `n` steps, plus one failed check per bus. The total is `O(n + m)`. This is the amortized argument of the lesson again: count the work per item over its whole life, not per bus.

Here is the same run as a picture of the line, with `|` marking `head` in the original array:

```text
start           | 4 2 5 3 1
after bus 0      4 2 | 5 3 1      (6 students)
after bus 1      4 2 | 5 3 1      (0 students, head did not move)
after bus 2      4 2 5 3 1 |      (9 students)
```

The marker only ever moves to the right. It moved 2 places for bus 0, 0 places for bus 1 and 3 places for bus 2: 5 moves in total, one per group. That is the whole cost of the simulation.

A wrong turn worth seeing: "fill each bus as well as possible, so let smaller groups behind get on".

```python
for g in list(line):
    if g <= seats:          # wrong here: later groups jump the line
        seats -= g
        boarded += g
        line.remove(g)
```

On the first sample, bus 1 (4 seats) would take the 3 and the 1 from behind the 5, print 4 instead of 0, and the last bus would take only the 5. The total number of students is the same, but the answers per bus are wrong. **Lesson: a queue is a promise of order. A better packing is a different problem, and here it is against the rules.**

A second wrong turn: `while groups and groups[0] < seats`. Then the group of 2 in bus 0, which needs exactly the 2 seats left, stays behind, and the output changes from the very first bus.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we compare with `<=`, so an exact fit boards? Yes.
- Do we stop at the first group that does not fit, without looking further? Yes, the `while` condition ends the loop.
- Are `seats` and `boarded` 64-bit? Yes, and the group sizes too, so their sum does not overflow.
- Does the last line count groups, not students? Yes, the size of the queue.
- Do we check for an empty queue before reading the front? Yes, first in the condition.

In C and JavaScript the queue is just the array of group sizes and a `head` index. Popping is `head++`, and the groups left are `n - head`. This is the simplest queue of all: nothing is ever added after the start, so we do not even need a ring.

A small detail about reading: the group sizes fit in 32 bits, but the seats can be up to `10^14`, so in Java read them with `nextLong()` and in C with `%lld`. If you read a seat count with `nextInt()`, Java throws a `NumberFormatException` on the first big bus, before your logic even runs.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each bus takes groups from the front while they fit, and stops at the first one that does not.

[[visual:picnic-bus-dry-run]]

### What is the time complexity?

Each group is popped at most once over the whole run, and each bus does one failed check at the end of its loop. So the total work is `O(n + m)`: the time complexity is linear. Reading the input is also `O(n + m)`.

Another way to see it is to follow **one group** through the run. It waits at the front while some buses are too small for it; each such bus costs one failed check, and that check is charged to the bus, not to the group. Then a bus is big enough, and the group boards: one successful check and one pop. After that, the group is gone and costs nothing more. So each group costs `O(1)` and each bus costs `O(1)` extra, which adds up to `O(n + m)`.

### What is the space complexity?

The queue holds at most `n` group sizes: `O(n)`.

### Interesting observations

- Without the no-skipping rule this would be a packing problem, which is much harder. The rule of the line is what makes a simple queue enough.
- A huge group at the front blocks every bus that is smaller than it. A bus that is big enough clears the block, and then many groups may board at once. Our tests have such blocks.
- The seats left on a bus are thrown away. The next bus starts with its own `c` seats.
- The answer of a bus never depends on later buses. That is what lets us print each line as soon as the bus leaves, in one pass over the input, with no need to store the buses.
- The order of the buses matters. With buses `6 4 10` the answers are `6 0 9` and no group is left. With `10 4 6` they are `6 0 5` and 2 groups are left: the 10-seat bus takes 4 and 2 but still cannot take the 5 with its 4 free seats, and the 6-seat bus takes the 5 but not the 3.

### How to test your own code

Before you submit, try these small cases by hand:

- Groups `2 2 2`, buses `2 2 2`: must print 2, 2, 2 and then 0.
- Groups `50 1 1 1`, buses `10 10 60`: must print 0, 0, 53 and then 0.
- Groups `4 4`, buses `3 3 3`: must print 0, 0, 0 and then 2.
- Three groups of `1000000000` and a bus of `3000000000`: must print `3000000000`.

### A closer look at the cost

Let's compare the three ways to remove the front group on the largest tests:

| line stored as | remove the front | total for 25000 boardings |
|---|---|---|
| Python list, `pop(0)` | shift up to 25000 items | about `3 · 10^8` moves |
| `deque` / `queue` / `ArrayDeque` | `O(1)` | about `25000` steps |
| array plus `head` | `head++` | about `25000` steps |

Both fast versions are fine. The array with `head` is the smallest possible queue: it works here because groups are never added after the start.

### Where this shows up for real

Printers that print whole documents in order, network routers that send whole packets in order, and lifts that take whole families in order all follow the same rule: take items from the front while the next one fits, and never reorder. Engineers call the bad side of this rule **head-of-line blocking**: one big item at the front makes everybody behind it wait, even when there is room for them. Our block tests show exactly that effect. Real systems sometimes add a second queue for small items to reduce it, which is a design choice, not a bug.

### Common mistakes

- Skipping a group that does not fit and boarding smaller groups behind it.
- `<` instead of `<=` for "fits".
- An `int` count of students on one bus.
- Printing the number of students left instead of the number of groups.
- Reading the front of an empty queue: in C++ `front()` on an empty queue is undefined behaviour.
- `pop(0)` on a list or `remove(0)` on an `ArrayList`: correct but slow.

### Edge cases our tests check

A single group and a single bus, a group bigger than every bus, buses filled exactly, a bus that takes everyone and later buses that find an empty line, seats left empty, the largest group sizes and buses, a front group that blocks several buses, a test where every bus prints 0 and every group is left, and `25000` groups with `25000` buses.

### Interview follow-ups

- "Groups may split." Then each bus simply takes `min(c, students left)`, and a queue is not even needed; just keep a running total.
- "A group that does not fit steps aside and joins the back of the line." Then it is a different queue process: the front group either boards or moves to the back, and the bus leaves after one full round with no boarding.
- "How many buses are needed so that everyone boards, if every bus has `c` seats?" Run the same loop with the same `c` again and again until the line is empty, and count; if the front group is bigger than `c`, the answer is "never".
- "For each group, print which bus it took." Keep a counter of buses and record it when you pop each group.

**Reflection: the queue turns "first come, first served" into code. Each bus looks only at the front and stops at the first group that does not fit; because every group leaves the line once, the whole simulation is linear.**
