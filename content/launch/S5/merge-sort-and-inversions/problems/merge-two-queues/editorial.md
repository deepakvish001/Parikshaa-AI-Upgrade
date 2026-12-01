## Problem

**Two queues of students are each sorted by height. Merge them into one line, shortest first, where on equal heights the student from queue A goes first. Print the labels (queue letter + 1-based place) of the new line.**

```text
Input                 Output
4 3                   B1 A1 A2 A3 B2 A4 B3
150 152 152 160
148 152 165
```

`148` (B1) is the shortest of all. Then `150` (A1). Three students are `152` cm tall: A2 and A3 come before B2, because queue A wins every tie. Then `160` (A4). Queue A is now empty, so B3 (`165`) walks in last.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most important question is "what happens on equal heights?" The whole problem is built around that answer.

Let's break the statement into its **key parts**:

- We get **two lists of heights**, `a` (queue A) and `b` (queue B).
- Each list is **already sorted**, shortest first. Equal heights can sit next to each other.
- We build **one** line, shortest first, by repeatedly taking a student from the **front** of one queue.
- On a tie the student from **queue A goes first**. This is not a detail: it decides the output.
- We print **labels**, not heights. A label is the queue letter and the **1-based** place in that queue.

Before any logic, let's write the shape of the function we will fill in:

```cpp
vector<string> mergeQueues(const vector<int>& a, const vector<int>& b) {
    // two pointers: i at the front of A, j at the front of B
    // repeat: send the shorter front student (A on a tie)
    // copy whatever is left
}
```

We don't know every line yet. But we know what goes in (two sorted lists), what comes out (`n + m` labels), and that the algorithm walks over both lists from the front.

### Questions about the input

- Can a queue be empty? **No.** Both `n` and `m` are at least 1.
- Is each queue sorted? **Yes**, non-decreasing: a height can repeat.
- Can a height in A be equal to a height in B? **Yes.** That is where the tie rule matters.
- How many students? **Up to `5 · 10^4` in each queue**, so up to `10^5` in the new line.
- How tall? **From 100 to 200 cm.** No overflow anywhere: we never add heights.

### Questions about the output

- What do we print? **Labels**, like `A3` or `B1`, separated by single spaces, on one line.
- Is the place 0-based or 1-based? **1-based.** The front student of A is `A1`.
- Is there always an answer? **Yes**: every student joins the line exactly once, so there are always `n + m` labels.
- Can two different outputs be correct? **No.** The tie rule fixes the order completely: every pair of students has one fixed order.

> **Note:** The last answer is worth checking in every problem with a sorted output. If ties could go either way, the judge would need a special checker. Here the statement removes that freedom, and the exact output is unique.

### Choosing what to store

The output asks for labels, but the comparison needs heights. We keep the two height lists as they are and walk over them with indexes. The label of a student is built from the index at the moment the student joins: `"A" + (i + 1)`. So we never need to store pairs or objects; the index already knows both the height (`a[i]`) and the place (`i + 1`).

This is a small but useful habit: before inventing a structure, check whether a plain index already carries all the information you need.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
A: 150          B: 150          ->  A1 B1
```

**Why this example?** It is the smallest possible case, and it is a tie. It tells us right away that A goes first even when nothing else is different.

```text
A: 120 130 140  B: 150 160 170 180  ->  A1 A2 A3 B1 B2 B3 B4
```

**Why this example?** Every student of A is shorter than every student of B. After three steps queue A is empty, and all of B is **left over**. The code must copy that leftover.

```text
A: 145 145 150 170 180  B: 145 160  ->  A1 A2 B1 A3 B2 A4 A5
```

**Why this example?** It is the second sample. B1 has place 1 and A2 has place 2, yet A2 goes first because the tie rule is about the **queue**, not about the place. Then queue B runs out and A is left over.

We will use the first sample for the hand run. It has a B student first, a three-way tie at `152`, and a leftover at the end, so it shows every part of the merge.

Some observations:

- The first student of the new line is the shortest student of all. Since both queues are sorted, the shortest of all is **one of the two front students**. Nobody behind a front student can be shorter than that front student.
- After that student leaves, the situation is the same as before, only one queue is shorter by one. So the same choice repeats.
- Every choice looks at **two numbers** and takes `O(1)` time. There are `n + m` choices.
- Once one queue is empty, there is nothing to compare. The other queue is already sorted, so its rest goes in as it is.

### Brute force

The most direct idea: forget that the queues are sorted. Put every student in one big list as a triple `(height, queue, place)` and sort the list.

```python
students = []
for i in range(n):
    students.append((a[i], "A", i + 1))
for j in range(m):
    students.append((b[j], "B", j + 1))
students.sort()
```

Python compares triples item by item. On equal heights it compares the queue letters, and `"A" < "B"`, so A goes first. On equal heights inside one queue it compares the places, so each queue keeps its order. This is exactly our rule.

It is correct, and it is a good **checker** for small tests. But it sorts `n + m` items, which costs `O((n + m) log(n + m))`, and it throws away the work that is already done: both queues came to us sorted.

Here is a complexity check. Can we do better than `O((n + m) log(n + m))`?

- `O(n + m)` means one pass, `O(1)` work per student. Every student must appear in the output, so we cannot do less than that.
- A single pass needs a way to know the next student without searching. The observation above gives exactly that: the next student is always one of the two fronts.

So `O(n + m)` is the target.

### Optimal

Keep **two pointers**: `i` is the front of A (the next student of A who has not joined yet), and `j` is the front of B. At the start `i = 0` and `j = 0`.

While both queues still have students:

- compare `a[i]` and `b[j]`;
- if `a[i] <= b[j]`, the student `A(i + 1)` joins the line and `i` moves on;
- otherwise `B(j + 1)` joins and `j` moves on.

After the loop one queue is empty. Copy the rest of A (if any), then the rest of B (if any). Only one of these two loops can do anything, but we write both, because we do not know which queue ran out.

```python
def merge_queues(a, b):
    n, m = len(a), len(b)
    i, j = 0, 0
    res = []
    while i < n and j < m:
        if a[i] <= b[j]:
            res.append("A" + str(i + 1))
            i += 1
        else:
            res.append("B" + str(j + 1))
            j += 1
    while i < n:
        res.append("A" + str(i + 1))
        i += 1
    while j < m:
        res.append("B" + str(j + 1))
        j += 1
    return res
```

Let's run it by hand on the first sample, from index 0. `a = [150, 152, 152, 160]`, `b = [148, 152, 165]`.

```text
i  j  a[i]  b[j]  compare         joins  line so far
0  0  150   148   150 <= 148? no  B1     B1
0  1  150   152   150 <= 152? yes A1     B1 A1
1  1  152   152   152 <= 152? yes A2     B1 A1 A2
2  1  152   152   152 <= 152? yes A3     B1 A1 A2 A3
3  1  160   152   160 <= 152? no  B2     B1 A1 A2 A3 B2
3  2  160   165   160 <= 165? yes A4     B1 A1 A2 A3 B2 A4
4  2  -     165   A is empty      B3     B1 A1 A2 A3 B2 A4 B3
```

Seven students, seven rows, one label per row. The output matches.

Let's also run the second sample, because there the other queue is left over. `a = [145, 145, 150, 170, 180]`, `b = [145, 160]`.

```text
i  j  a[i]  b[j]  compare         joins
0  0  145   145   145 <= 145? yes A1
1  0  145   145   145 <= 145? yes A2
2  0  150   145   150 <= 145? no  B1
2  1  150   160   150 <= 160? yes A3
3  1  170   160   170 <= 160? no  B2
3  2  170   -     B is empty      A4
4  2  180   -     B is empty      A5
```

Output `A1 A2 B1 A3 B2 A4 A5`, as expected. This time the second leftover loop does nothing and the first one copies two students.

Look at rows 3 and 4 of the first table: the same comparison `152 <= 152` sends A2 and then A3 before B2. That is the tie rule at work. The `=` inside `<=` is the whole rule.

> **Note:** The merge is **stable** because of `<=`. Stable means: two equal items leave in the same order in which they came, if we think of queue A as standing "before" queue B. Merge sort builds on exactly this merge, and it is the reason merge sort is a stable sort.

Why is this always correct, and not only on our two samples? Here is the argument in three lines.

1. **Invariant:** before every step, the line built so far holds the shortest students of all, in the right order, and every student still waiting is at least as tall as the last student in the line.
2. **Step:** the next student we pick is the smaller of the two fronts. Every waiting student of A is at least `a[i]` tall, and every waiting student of B is at least `b[j]` tall, because the queues are sorted. So the smaller front is the shortest of all waiting students, and on a tie A's front is exactly the student the rule wants first.
3. **End:** after `n + m` steps nobody is waiting, and by the invariant the whole line is in the right order.

This kind of argument (what stays true, why one step keeps it true, what it means at the end) is how you convince yourself, and an interviewer, that a greedy two-pointer loop is right.

Now a wrong turn worth seeing. Many people write the comparison the other way round, "take the shorter one; if not shorter, take B":

```python
if a[i] < b[j]:
    res.append("A" + str(i + 1))
    i += 1
else:
    res.append("B" + str(j + 1))
    j += 1
```

On the first sample, at `152` against `152` the test `152 < 152` is false, so B2 joins before A2 and A3. The line becomes `B1 A1 B2 A2 A3 A4 B3`. The heights are still sorted, so it looks right, but the labels are wrong. **Lesson: a sorted result is not enough when ties have a rule. The `<` or `<=` decides who wins a tie, so pick it on purpose.**

A second wrong turn: "on a tie, the student who is nearer to the front of their queue should go first". That compares places, `i <= j`, instead of queues. On the second sample A2 (place 2) against B1 (place 1) would send B1 first. **Lesson: read the tie rule literally. "Queue A goes first" is about the queue only.**

A third one is quieter. After the main loop, some people copy only the rest of A, because in their test A was the longer queue. On the first sample B3 is left over and simply disappears: the output has six labels instead of seven. **Lesson: after a two-pointer loop, ask "which side can be left over?" The answer is usually "either", so handle both.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Is the comparison `a[i] <= b[j]` (with `=`), so that A wins ties? Yes.
- Does each branch move **its own** pointer, `i` for A and `j` for B? Yes.
- Is the label 1-based, `i + 1` and `j + 1`? Yes.
- Are there two leftover loops, one for A and one for B? Yes.
- Is the output one line with single spaces? Yes. We build the whole line as one string and print it once, because up to `10^5` small prints would be slow in some languages.

The C version does not build strings. It fills two arrays: the queue letter and the place of each student in the new line, and `main` prints them as `%c%d`.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample, step by step: each frame is one student joining the line, from queue A, from queue B, or from the leftover.

[[visual:queues-dry-run]]

### What is the time complexity?

Every step of the main loop moves `i` or `j` forward by one, and every step of a leftover loop does the same. Together `i` moves `n` times and `j` moves `m` times, so there are exactly `n + m` steps, each `O(1)`. The time complexity is `O(n + m)`: at most `10^5` steps here.

### What is the space complexity?

The answer itself has `n + m` labels, so `O(n + m)` for the output. Apart from that the merge uses only the two pointers: `O(1)` extra space.

### Interesting observations

- The merge never looks back. Once a student joins the line, nobody shorter can come later, because both fronts are at least as tall as that student.
- The number of comparisons is at most `n + m - 1`. When one queue runs out early, it can be much less: in the example `A: 120 130 140` only 3 comparisons happen, and the 4 students of B are copied without any comparison.
- The stable merge is the heart of merge sort. In the lesson's merge sort, the left half plays queue A and the right half plays queue B. Because the left half wins ties, equal numbers never swap places, and the whole sort is stable.
- The merge needs both queues to be sorted. If queue A were `160 150`, the front `160` would hide the shorter `150` behind it, and comparing fronts would put a taller student first. The precondition "each queue is sorted" is what makes "compare two fronts" enough. When you use a merge inside merge sort, the recursion is what makes both halves sorted before the merge starts.
- The tie rule can also be read as a sort key: sort by `(height, queue, place)`. The merge produces exactly that order, but in one pass instead of a full sort.

### Common mistakes

- Using `<` instead of `<=`: B wins the ties.
- Breaking ties by place (`i <= j`) instead of by queue.
- Copying only one leftover, so the tall end of the other queue is lost.
- Printing 0-based places (`A0`) instead of 1-based ones.
- Sorting everything again: correct, but it ignores the gift that the input is sorted.

### Testing against the brute force

For a problem like this a **stress test** is cheap. Write a tiny generator that makes two short sorted lists with heights from a small range (so ties are frequent), run both the merge and the sort-based brute force, and compare the outputs. Repeat a few thousand times. With heights from only three values, almost every run has ties across the queues, so a `<` instead of `<=` is caught in the first few runs. With very different sizes, like 1 and 9, the leftover bug is caught too. When the two programs disagree, the generator's small input is already a minimal example to debug by hand.

### Edge cases our tests check

One student in each queue (with a tie and without), all students of the same height (`10^5` ties in a row), every A shorter than every B (all of B left over), every B shorter than every A, a tie at every pair, a B student tied with several A students of larger places, and two full queues of `5 · 10^4`.

### Interview follow-ups

- "Merge `k` sorted queues, not two." Merge them two at a time in pairs, like a tournament, or keep the `k` fronts in a heap. You will meet both later.
- "Do it in place, with one array that holds A and then B." The simple merge needs a second array. In-place stable merging exists but is much harder; in practice we use one temporary buffer, as merge sort does.
- "Now B wins ties." Change `<=` to `<`. One character decides stability, which is why it deserves a comment in the code.

**Reflection links a new idea to an old one: two pointers on two sorted lists turn "find the smallest of all" into "compare two fronts", and the `=` in `<=` is the whole reason merge sort keeps equal items in order.**
