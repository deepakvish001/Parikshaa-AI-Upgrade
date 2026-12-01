## Problem

**Run a first-come, first-served line of dabbas with two crates that only open at the top. Carry dabbas from crate A to crate B only when B is empty. For every `-`, print the dabba given out (or `EMPTY`), and at the end print the total moves.**

```text
Input              Output
7                  5
+ 5                8
+ 8                2
-                  EMPTY
+ 2                3
-
-
-
```

The first `-` carries 8 and 5 to crate B (2 moves) and gives out 5. The second takes 8 straight from B. The third carries 2 (1 move). The fourth finds nothing: `EMPTY`. Total: 3 moves.

## Understand The Problem

Let's not jump to code. The rules are short, but each word matters, and one wrong word in our head gives a wrong count.

> **Note:** In an interview, a design question like "build a queue from two stacks" is always followed by "and what does one operation cost?". Prepare two answers: the worst case of **one** operation, and the total of **all** operations. They are different, and the second one is the interesting one.

Let's break the statement into its **key parts**:

- A **crate** is a stack: we can put on the top and take from the top, nothing else.
- The **line** is a queue: the oldest dabba must go out first.
- `+ x` always puts the dabba on top of **crate A**.
- `-` carries dabbas from A to B **only when B is empty**, and then it carries **all** of A.
- Every dabba carried is **1 move**. Taking a dabba out of B is not a move.
- If both crates are empty, the answer is `EMPTY` and nothing moves.
- After all commands we print the **total moves**.

Before any logic, let's write the shape of the functions we will fill in:

```python
def push_dabba(x):
    # x goes on top of crate A
    ...

def pop_dabba():
    # return the oldest dabba and remove it, or -1 if there is none
    # (count every dabba carried from A to B)
    ...
```

We don't know the inside yet. But we know what each function receives and returns, and that `pop_dabba` also changes a counter.

### Questions about the input

- Can a `-` come before any `+`? **Yes.** Then the answer is `EMPTY`.
- Can numbers repeat? **Yes.** We print numbers, so equal numbers are fine; we never search by number.
- How many commands? **Up to `5 · 10^4`.**
- Is there always a `-`? **Yes**, at least one.

### Questions about the rule

- Does a `-` carry dabbas when B is **not** empty? **No.** The top of B is already the oldest dabba.
- When B is empty, does it carry only one dabba? **No.** It carries **all** of crate A.
- Does a `+` ever touch crate B? **No.** New dabbas always go on A.

### Questions about the output

- How many lines? **One for each `-`, and one more** for the moves.
- How big can the moves be? At most the number of `+` commands, so at most `5 · 10^4`. A normal integer is enough.

### Questions about the method

- May we use a ready-made queue, like `deque` or `ArrayDeque`? **For the dabba numbers, yes, but it cannot tell us the moves.** The moves are defined by the two crates, so we must build the crates.
- Do we need to remember which dabba is where? **Only through the two stacks.** Their tops and their sizes are all we ever use.
- Is one slow command a problem? **No**, as long as the total over all commands is small. We will prove that it is.

Let's restate the task in our own words: **simulate two stacks exactly as the rule says, and count every dabba that changes crate.** Nothing in the rule asks for a clever formula; the cleverness is in seeing why the honest simulation is fast.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first and draw both crates. We write a crate from bottom to top, so the **last** number is the top.

```text
+ 1, + 2, + 3      A = [1, 2, 3]       B = []
-                  B empty: carry 3, then 2, then 1
                   A = []              B = [3, 2, 1]    give out 1   (3 moves)
```

**Why this example?** It shows **why** carrying works. Taking A apart from the top reverses it, so the oldest dabba, 1, ends up on top of B.

```text
A = []        B = [3, 2]       + 4  ->  A = [4]   B = [3, 2]
-             B is not empty: give out 2, A is not touched
-             B is not empty: give out 3
-             B empty: carry 4 (1 move), give out 4
```

**Why this example?** It shows **when** carrying is wrong. If we carried 4 while B still had 2 and 3, it would land on top of them and go out before them.

```text
-       A = []   B = []   ->  EMPTY, 0 moves
```

**Why this example?** It is the empty case: no dabba, no move, and we must not crash on an empty stack.

Some observations:

- Inside crate B, from top to bottom, the dabbas are in **arrival order**. Inside crate A, from bottom to top, they are also in arrival order, and every dabba in A is **newer** than every dabba in B.
- So the oldest dabba is the top of B if B is not empty, and the bottom of A otherwise.
- The bottom of A can be reached only by carrying **all** of A. That is exactly the rule.

### Brute force

The simplest correct idea does not use crates at all. Keep the line in one list, oldest first, and remove from the front. To count the moves, remember how many of the oldest dabbas are in B right now:

```python
line = []        # the whole line, oldest first
in_b = 0         # how many of the oldest dabbas are in crate B
# on "-":  if line is empty -> EMPTY
#          if in_b == 0: moves += len(line); in_b = len(line)
#          give out line.pop(0); in_b -= 1
```

When B is empty, **every** dabba in the line is in A, so all of them move. This brute force is short and easy to trust, and we use it to check our real code. But `line.pop(0)` shifts the whole list each time, so in the worst case it is `O(q^2)`. It also hides the crates, and the problem asks us to build them.

### Optimal

Now the real crates. Two lists used as stacks, and a counter:

```python
def pop_dabba():
    global moves
    if not out:                  # crate B is empty
        while inp:               # carry all of crate A, top first
            out.append(inp.pop())
            moves += 1
    if not out:
        return -1                # both crates empty
    return out.pop()             # the oldest dabba
```

`push_dabba(x)` is a single `inp.append(x)`.

Let's run it by hand on the first sample, from the first command:

```text
cmd    A           B          moves   printed
+ 5    [5]         []         0
+ 8    [5, 8]      []         0
-      []          [8, 5]     2       5      (B was empty: carried 8, 5)
       []          [8]
+ 2    [2]         [8]        2
-      [2]         []         2       8      (B not empty: A untouched)
-      []          [2]        3       2      (B was empty: carried 2)
       []          []
-      []          []         3       EMPTY
end                                   3
```

The printed lines are `5 8 2 EMPTY 3`, as expected.

Let's also run the second sample, because it has a dabba that must wait:

```text
cmd    A            B            moves   printed
+ 1    [1]          []           0
+ 2    [1, 2]       []           0
+ 3    [1, 2, 3]    []           0
-      []           [3, 2, 1]    3       1      (carried 3, 2, 1)
-      []           [3]          3       2
+ 4    [4]          [3]          3
-      [4]          []           3       3      (B not empty: 4 waits)
-      []           []           4       4      (carried 4)
end                                      4
```

Dabba 4 arrived when B still held 3. It waited in A for one more delivery, and only then it travelled. Every dabba travelled exactly once, so the moves equal the number of dabbas, 4.

Why is the order always right? Here is the **invariant**, the fact that is true after every command:

- B, read from top to bottom, holds the oldest dabbas of the line in arrival order;
- A, read from bottom to top, holds the newest dabbas of the line in arrival order;
- every dabba in B is older than every dabba in A.

A `+` adds the newest dabba on top of A, which keeps all three facts. A `-` with B not empty removes the top of B, the oldest dabba, which keeps them too. A `-` with B empty carries A top first: the newest dabba goes in first and ends at the bottom of B, the oldest goes in last and ends on top. So B now holds the whole line in the right order, A is empty, and the three facts hold again. Since they hold after every command, every delivery gives out the oldest dabba.

Now the important question: **how fast is it?** One `-` can carry a lot. If 25000 dabbas come and then one `-` arrives, that single command makes 25000 moves. Isn't that `O(q)` per command and `O(q^2)` in total?

No. Follow **one dabba** instead of one command. Its whole life is:

1. it is pushed on A (once);
2. it is carried from A to B (at most once, because nothing ever goes from B back to A);
3. it is popped from B (at most once).

So every dabba causes at most 3 steps in its whole life. With at most `q` dabbas, all commands together make at most `3q` steps. One command may be expensive, but expensive commands **use up** dabbas that can never be carried again. This is the aggregate method of the lesson: count the total over the whole run, then divide by the number of commands. Each command is `O(1)` **amortized**.

A wrong turn worth seeing: "after giving out a dabba, put the rest back into A, so A always holds the whole line".

```python
def pop_dabba():
    global moves
    if not inp:
        return -1
    out = []
    while inp:
        out.append(inp.pop()); moves += 1
    x = out.pop()
    while out:
        inp.append(out.pop()); moves += 1
    return x
```

The numbers it gives out are correct. But on the first sample it counts `2 + 1` moves for the first `-` (8 and 5 out, 8 back), `2 + 1` for the second (2 and 8 out, 2 back), and `1` for the third: 7 moves, not 3. Worse, a dabba now travels at every delivery, so 25000 dabbas followed by 25000 deliveries make about `25000^2 = 6.25 · 10^8` moves. **Lesson: the trick of two stacks works only because a dabba never goes back. If items can return, the "each item moves once" argument breaks.**

> **Note:** The moves count is not a detail added to make the problem judgeable. It **is** the cost of the data structure. A solution that gives the right dabbas but carries them back and forth is a correct queue with the wrong complexity, and the count shows it.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `+` only push on A? Yes.
- Does `-` carry only when B is **empty**, and then **all** of A? Yes.
- Do we count **each dabba** carried, not each carrying trip? Yes, `moves` grows inside the loop.
- Do we check for both crates empty **after** carrying? Yes: if A had dabbas, B is no longer empty.
- Is the last line always printed, even when it is 0? Yes.
- In Java and C we use arrays of size `q` with a top index; no dabba is ever lost or copied twice, so `q` cells per crate are enough.

[[code-tabs]]

Notice how short this part is. The real work was in seeing why carrying only when B is empty keeps the order right and the total small.

## Testing / Reflection

Let's watch the code on the first sample: the pushes fill crate A, the first `-` carries everything, and later `-` commands either use B directly or carry again.

[[visual:dabba-dry-run]]

### What is the time complexity?

Every dabba is pushed once, carried at most once and popped at most once, so all `q` commands together make at most `3q` stack steps. The time complexity is `O(q)` in total, which is `O(1)` amortized per command. One single `-` can still cost `O(q)`; that is the difference between "amortized" and "worst case per command".

### What is the space complexity?

`O(q)`: each dabba is in exactly one crate at any time.

### Worst case against amortized, in numbers

Take the anti test with all pushes first: 25000 `+` and then 25000 `-`. The first `-` carries 25000 dabbas, the most expensive single command possible here. The other 24999 deliveries carry nothing. Total moves: 25000. Spread over 50000 commands, that is half a move per command. Now take strict alternation, `+ -  + -  ...`: every delivery carries exactly one dabba, and the total is again 25000. The most expensive command differs by a factor of 25000 between the two tests, but the totals are the same. That is what amortized analysis promises: a bound on the **total**, whatever the order.

### A check with the bank of coins

The lesson's bank method gives the same answer one command at a time. Let every `+` pay 3 coins: 1 for its own push, and 2 saved on the dabba. When the dabba is carried, it spends 1 saved coin; when it is popped, it spends the other one. A `-` itself pays nothing extra. The bank never goes below 0, because a dabba is carried and popped at most once, and it brought the coins for both. So `q` commands cost at most `3q` coins, and each command is `O(1)` amortized. This is the same "3 coins per push" that the lesson gives for this structure.

### Interesting observations

- The moves at the end are at most the number of `+` commands. A dabba that is never asked for may never move at all.
- The moves depend only on **when B becomes empty**, not on the numbers on the dabbas.
- Sample 2 shows a dabba that waits in A even though B is almost empty: carrying early would not save any move, it would only break the order.
- If every `-` comes right after its `+`, each delivery carries exactly one dabba; if all `+` come first, the first delivery carries everything and the rest carry nothing. The total is the same in both cases.

### Common mistakes

- Carrying from A to B while B is not empty: newer dabbas land on top of older ones.
- Carrying only one dabba when B is empty: the oldest dabba is at the **bottom** of A, so we must carry all of it.
- Putting the dabbas back into A after each delivery: correct numbers, wrong moves, and `O(q^2)` time.
- Counting carrying trips instead of dabbas.
- Popping from an empty B when both crates are empty: a crash instead of `EMPTY`.
- Forgetting to print the moves when there were none.

### How to test your own code

Write the brute force with one list and the `in_b` counter, generate random command lists of length 1 to 30, and compare both outputs line by line. Include lists that start with `-`, lists with only `+` and one `-` at the end, and lists that alternate. The common mistakes above all show up within a few hundred random lists.

### Two crates or a ring?

A real program could also build the queue as a **ring**, an array with a front index and a count, as in the ring buffer problems of this module. A ring gives every operation `O(1)` in the worst case, not only amortized, and it never moves an item. So why learn the two-crate version? Because sometimes you only **have** stacks: a stack that knows its minimum, a stack of undo states, or two programs that each can only push and pop. The two-stack queue turns any stack with an extra power into a queue with the same power, and the amortized argument tells you it costs nothing extra in total.

### Edge cases our tests check

`-` before any `+`, a single dabba, deliveries that find both crates empty in the middle, a new dabba arriving while B still holds older dabbas, equal numbers, the smallest and largest numbers, all pushes followed by all deliveries, strict alternation, and `5 · 10^4` commands.

### Interview follow-ups

- "Add `front()`, which only looks at the oldest dabba." Do the same carrying as `pop`, then read the top of B without removing it.
- "Can one command be `O(1)` in the worst case, not only amortized?" Yes, with more care: start carrying a little at every command before B runs out. It is much more code, and rarely needed.
- "Build a stack from two queues." The idea reverses, but one of the two operations becomes `O(n)` every time, not only amortized.
- "Each dabba also has a weight; give the heaviest dabba in the line at any time." Keep the maximum of each crate on the side, like a min-stack; the maximum of the line is the larger of the two.

**Reflection: the rule "carry only when B is empty, and then carry everything" does two jobs at once. It keeps the order right, because B always holds the oldest dabbas, and it keeps the cost small, because no dabba ever travels twice. When you claim that something is fast on average, find the thing that is used up, here the trip from A to B, and count it over the whole run.**
