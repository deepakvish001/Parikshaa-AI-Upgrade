## Problem

**Students form a tree under student 1. A student reports his total (his own money plus his juniors' totals) only after all his juniors have reported, and juniors are asked in increasing order. Print every report in order, using your own stack instead of recursion.**

```text
Input              Output
5                  4 40
1 1 2 2            5 50
10 20 30 40 50     2 110
                   3 30
                   1 150
```

2 and 3 are under 1, and 4 and 5 are under 2. Student 2 must wait for 4 and 5, so he reports `20 + 40 + 50 = 110`. Vikram reports last: `10 + 110 + 30 = 150`.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here they are: "when exactly does a student report?" (after all his juniors), "in what order are juniors asked?" (increasing numbers), "how big can a total be?" (`4 · 10^10`), and "how deep is the tree?" (up to `4 · 10^4`).

Let's break the statement into its **key parts**:

- The students form a **tree** rooted at student 1.
- A student's report depends on his juniors' reports. So the juniors must **finish first**.
- Juniors are handled **one at a time**, in increasing order, and each junior's whole chain finishes before the next junior starts.
- This order, "everything under a person first, then the person", is called **postorder**.
- Each line of output is **two numbers**: who reports, and his total.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<pair<int, long long>> reportOrder(int n, const vector<vector<int>>& kids,
                                         const vector<long long>& dues, const vector<int>& par) {
    // walk the tree in postorder with our own stack
    // when a student finishes, record (student, total) and add the total to his senior
}
```

We don't know every line yet. But we know there are two kinds of moments: "send a junior down" and "a student finishes".

### Questions about the input

- Can a senior have a larger number than his junior? **Yes.** In the second sample student 4 is the senior of student 2.
- Can a student have collected 0? **Yes.**
- How big is a total? Up to `4 · 10^4` students times `10^6` rupees, so **`4 · 10^10`**. That is above `2147483647`: use 64-bit integers.
- How deep can the tree be? **`n - 1` levels**, one long chain.

### Questions about the output

- How many lines? **`n`**, one per student.
- Who reports first? The first student with no juniors that we reach by always going to the **smallest** junior.
- Who reports last? **Always student 1.**

### Preorder or postorder?

It helps to compare this problem with a phone tree where each person is **called**. A call happens when you first reach a person, before her juniors: that is preorder, `1 2 4 5 3` on our first sample. A report happens when you **leave** a person, after her juniors: that is postorder, `4 5 2 3 1`. The walk through the tree is the same in both; only the moment we write a person down changes. So the plan for this problem is the plan for the preorder, plus a way to come back to each student after his juniors.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
5
1 2 3 4
1 1 1 1 1     ->  5 1, 4 2, 3 3, 2 4, 1 5
```

**Why this example?** A chain. The deepest student reports first, and every report carries everything below it. On a chain of `4 · 10^4`, a recursive solution is `4 · 10^4` calls deep.

```text
6
1 1 1 1 1
6 5 4 3 2 1   ->  2 5, 3 4, 4 3, 5 2, 6 1, 1 21
```

**Why this example?** A star. Every junior reports at once, in increasing order, and Vikram adds them all up at the end.

```text
5
3 4 5 1
1 2 3 4 5     ->  2 2, 3 5, 4 9, 5 14, 1 15
```

**Why this example?** A chain whose numbers fall: 1, 5, 4, 3, 2. Student 2 is at the bottom and reports first. The tree decides the order, not the numbers.

We will use the first sample for the hand run: it has a student who must wait for two juniors, and a junior with no juniors at all.

Some observations:

- The natural way to write the rule is **recursion**: `report(v)` sets `t = d_v`, adds `report(c)` for each junior `c`, then prints `v t` and returns `t`.
- Unlike a preorder, there is work **after** the calls on the juniors: adding their totals and printing. So the computer must remember, for every unfinished student, **how far** he has got. The call stack does that with the return address and the loop variable.
- To replace the call stack, our own stack must hold the same thing: the student **and** how far he has got.

### Brute force

Write the recursion as it is:

```python
def report(v):
    t = dues[v]
    for c in kids[v]:
        t += report(c)
    lines.append(f"{v} {t}")
    return t
```

It is correct and `O(n)`. The problem, as in every deep tree, is the **depth**. On a chain of `4 · 10^4`, Python stops at 1000 frames by default; with a raised limit each frame still costs real memory, and other judges may crash. Java's default stack on most judges holds about `10^4` frames. C++ might survive this size, but the same code on a deeper tree would not.

### Optimal

Each frame on our stack holds two numbers:

- `v`: the student,
- `k`: how many of his juniors he has **already handled**.

We keep them in two parallel stacks `sv` and `sk`. A total array `tot` starts with each student's own money. The loop looks at the **top** frame:

- If `k` is less than the number of juniors of `v`, the next junior is `kids[v][k]`. Set the frame's `k` to `k + 1` (so we do not send the same junior twice), and push a new frame `(kids[v][k], 0)`. This is the "call".
- Otherwise every junior has reported. **Pop** the frame, **print** `v` and `tot[v]`, and **add** `tot[v]` to the total of `v`'s senior. This is the "return".

```python
def report_order(n, kids, dues, par):
    tot = dues[:]
    out = []
    sv, sk = [1], [0]
    while sv:
        v, k = sv[-1], sk[-1]
        if k < len(kids[v]):
            sk[-1] = k + 1
            sv.append(kids[v][k])
            sk.append(0)
        else:
            sv.pop()
            sk.pop()
            out.append((v, tot[v]))
            if v != 1:
                tot[par[v]] += tot[v]
    return out
```

Notice that a junior adds his total to the senior **at the moment he finishes**. By the time the senior's frame is popped, every junior has finished, so `tot[senior]` is complete.

Let's run the first sample by hand, from the start. `kids[1] = [2, 3]`, `kids[2] = [4, 5]`; `tot` starts as `10 20 30 40 50` for students 1 to 5. Each frame is written `v:k`, bottom to top.

```text
top    action                                   frames            tot (1..5)
1:0    send junior 2 down                       1:1 2:0           10 20 30 40 50
2:0    send junior 4 down                       1:1 2:1 4:0       10 20 30 40 50
4:0    no juniors: report 4 40, tot[2] += 40    1:1 2:1           10 60 30 40 50
2:1    send junior 5 down                       1:1 2:2 5:0       10 60 30 40 50
5:0    no juniors: report 5 50, tot[2] += 50    1:1 2:2           10 110 30 40 50
2:2    done: report 2 110, tot[1] += 110        1:1               120 110 30 40 50
1:1    send junior 3 down                       1:2 3:0           120 110 30 40 50
3:0    no juniors: report 3 30, tot[1] += 30    1:2               150 110 30 40 50
1:2    done: report 1 150                       (empty)
```

The reports are `4 40`, `5 50`, `2 110`, `3 30`, `1 150`, as expected.

Look at the frame `2:1`. When it is on top for the second time, it remembers that junior 4 is already handled, so it sends junior 5 next. **That `k` is the "where to resume" of the recursion**: in the recursive code it is the position of the `for` loop inside `report(2)`.

Now the second sample, where the numbers do not follow the tree. `kids[1] = [3, 4]`, `kids[3] = [6, 7]`, `kids[4] = [2, 5]`, and `tot` starts as `5 1 2 3 4 6 7` for students 1 to 7. We list only the reports and what they add:

```text
frames 1:1 3:1 6:0    6 has no juniors   report 6 6     tot[3] = 2 + 6 = 8
frames 1:1 3:2 7:0    7 has no juniors   report 7 7     tot[3] = 8 + 7 = 15
frames 1:1 3:2        3 is done          report 3 15    tot[1] = 5 + 15 = 20
frames 1:2 4:1 2:0    2 has no juniors   report 2 1     tot[4] = 3 + 1 = 4
frames 1:2 4:2 5:0    5 has no juniors   report 5 4     tot[4] = 4 + 4 = 8
frames 1:2 4:2        4 is done          report 4 8     tot[1] = 20 + 8 = 28
frames 1:2            1 is done          report 1 28
```

Student 2 reports in the middle, after 3's whole wing, because he sits under 4, and 4 is Vikram's second junior. His small number does not move him earlier.

#### The frames side by side with the recursion

Here is what the recursive version keeps on the call stack at the moment student 5 is being handled, next to our frames:

```text
recursion:   report(1), loop at junior 2    report(2), loop at junior 5    report(5)
our stack:   1:1                            2:2                            5:0
```

Each recursive frame becomes one of our frames. The loop position becomes `k`. The local variable `t` becomes `tot[v]`. The "return value added to the caller" becomes `tot[par[v]] += tot[v]`. Nothing else is needed.

#### Why every student reports exactly once, at the right time

Every student except 1 gets a frame exactly once: when his senior's `k` reaches him. A frame is popped only when its `k` equals the number of juniors, that is, after every junior got a frame **and** that junior's frame was popped (it was above ours, so it had to go first). So a student is popped, and reports, only after all his juniors reported. And juniors get frames in order `k = 0, 1, 2, …`, which is increasing order of their numbers.

> **Note:** In the problem `fest-call-chain-order` a stack of plain people was enough, because each person's work (being called) came **before** her juniors. Here the work comes **after**, so a frame needs the extra `k`. This is the general recipe for turning any recursion into a loop: a frame stores the arguments, the locals that must survive a call, and where to resume.

#### What a frame does not need

A frame does not need the student's total: `tot[v]` lives in a normal array, because only one frame per student ever exists. It does not need the senior either: `par[v]` is already known. Keeping frames small matters when there are `4 · 10^4` of them on the stack at once. In general, a frame needs only what is **different for each call** and must **survive** the calls below it. Here that is just `k`.

### Wrong turns worth seeing

**Reporting on entry.** Copy the preorder loop: pop a student, print him, push his juniors. Then each student is printed **before** his juniors, and his total is only his own money, because nobody has added to it yet. On the first sample the first line becomes `1 10`. **Lesson: when the work needs the children's results, the parent must stay on the stack while the children run.**

**`int` totals.** One student's money fits easily in `int`. But a total collects a whole subtree: `4 · 10^4` students with up to `10^6` each is `4 · 10^10`, which wraps around in 32 bits. **Lesson: ask how big a sum can grow, not how big each part is.**

**Walking the juniors from the last one.** Starting `k` at the last junior and going down is a natural habit after writing a preorder with "push the largest first". But here we do not push all juniors at once; we send them one by one, so the order we walk them is the order they report. Walking from the largest gives the right totals in the wrong order.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does a frame hold **both** the student and `k`? Yes.
- Do we set `k = k + 1` **before** pushing the junior, so the junior is not sent twice? Yes.
- Is the report printed when the frame is **popped**? Yes.
- Is `tot[v]` added to the **senior** at the same moment? Yes, and never for student 1, who has no senior.
- Are totals **64-bit**? Yes.
- Is there **no recursion**? Yes.

We keep `sv` and `sk` as two separate arrays rather than one array of pairs. Both work. Two arrays of plain integers are simpler in C and Java, and they are easy to draw: the dry run below shows `sv` as the column of open frames, and `sk` right next to it.

In Java and C, the two stacks are plain `int` arrays with one shared index, and the juniors are stored in arrays (`int[][]` in Java, one block per student in C) filled with `i = 2, 3, …, n`, so each block is already in increasing order. JavaScript numbers are exact up to `2^53`, far above `4 · 10^10`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about what a frame has to remember.

## Testing / Reflection

Let's watch the code on the first sample: frames go down one junior at a time, and each report adds its total to the senior.

[[visual:holi-fund-dry-run]]

### What is the time complexity?

Each student gets one push and one pop, and each step of the loop does exactly one of the two. So the loop runs `2n` times in all, and the time complexity is `O(n)`.

### What is the space complexity?

The frames take at most `2n` numbers, the juniors' lists `n - 1`, and `tot` `n`. So `O(n)`.

### Interesting observations

- The stack of frames, read from bottom to top, is always the **path** from Vikram down to the student being handled. Its height is the depth of that student.
- So here the stack is deepest on a **chain**, the same case that is dangerous for recursion. The difference is that our stack lives on the heap, where `4 · 10^4` frames take less than a megabyte.
- The last line is always student 1, and his total is the sum of all `d_i`. That is a free check for your output.
- A student with no juniors gets pushed and popped in two steps in a row: his frame is sent down, finds `k = 0` equal to his number of juniors, and reports at once. In a star, every junior of Vikram goes through exactly these two steps, one after another.
- Every student's report comes right after the reports of his whole subtree, so the subtree of any student is one contiguous block of lines that **ends** with him.

### A quick sanity check on any output

Three facts let you check an answer by eye. The last line is student 1. The total on the last line is the sum of all `d_i`. And every student appears **after** all his juniors. If any of the three fails, look first at the moment you print, then at the moment you add to the senior.

### Common mistakes

- Using a plain stack of students, as in a preorder.
- Forgetting to move `k` forward, so the same junior is sent again and again. The stack then grows without end, until the program runs out of memory or time. Always update the frame **before** you push the next one: after the push, the top frame is a different one.
- Adding a junior's total to the senior too early, before the junior's own juniors are done.
- `int` totals.
- Recursion on a `4 · 10^4`-deep chain.

### How the tests catch each wrong idea

- **Report on entry** fails on any student with a junior: the first sample already shows it.
- **`int` totals** fail on the `anti` tests, where a chain and a broom of `4 · 10^4` students carry close to `10^6` each.
- **Largest junior first** fails on any student with two or more juniors, which both samples have.

### Edge cases our tests check

Two students, a chain in number order and in falling number order, a star, a full binary tree, all amounts 0, the largest amounts on a chain, chains, stars and brooms of `4 · 10^4`, and large random trees.

### Interview follow-ups

- "Also print each student's **depth**." Push the depth in the frame too.
- "Print each total **in student order** instead." Then the order does not matter, and a simpler loop works: visit students so that juniors come before seniors (for example the reverse of a preorder) and add each total to the senior.
- "Find the student whose wing collected the most." Keep the maximum while reporting.
- "Print only the students whose wing total is above `X`." Test `tot[v]` at the moment of the report. The frame logic does not change at all, which shows how cleanly the "call" part and the "return" part of the loop are separated.
- "The tree is given as a list of edges, not seniors." First find each student's senior with a stack walk from student 1, then run the same loop.

**Reflection: a frame is the memory of an unfinished call. When nothing happens after the calls, a frame is just a name; when something does, the frame also needs to know where to resume. Writing that `k` by hand is what the computer does for us in every recursive function.**
