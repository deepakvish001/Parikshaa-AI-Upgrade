## Problem

**A teacher stores the attendance marks of roll numbers `1` to `n`. Parents ask about one roll number at a time. For each question, print the mark of that roll number, using a function `markOf(a, r)`.**

```text
Input              Output
6                  25
23 19 25 0 21 24   23
5                  24
3                  0
1                  25
6
4
3
```

Roll `3` has mark `25`, roll `1` has `23`, roll `6` (the last one) has `24`, roll `4` has `0`, and roll `3` is asked again.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here one question, "do the numbers start at 0 or at 1?", decides the whole answer.

Let's break the statement into its **key parts**:

- We get `n` **marks**, in roll number order: the first mark belongs to roll `1`, the second to roll `2`, and so on.
- Then we get `q` **questions**. Each question is **one roll number** `r`.
- For each question we print **the mark**, not the roll number.
- The **important part**: roll numbers start at `1`, but array boxes start at `0`. This is where the bug lives.

Before any logic, let's write the shape of the code:

```cpp
int markOf(const vector<int>& a, int r) {
    // return the mark of roll number r
}
```

We don't know the body yet. But we know what goes in (the array and one roll number) and what comes out (one mark).

### Questions about the marks

- Can a mark be zero? **Yes**. A student who never came has mark `0`.
- How big can a mark be? **At most 200.** An `int` is more than enough.
- Can two students have the same mark? **Yes**. It does not matter here: we look up by roll number, not by mark.

### Questions about the roll numbers

- Is every roll number asked between `1` and `n`? **Yes**. We never need to print "not found".
- Can the same roll number come twice? **Yes**, and we answer it every time.
- Can roll `n`, the last student, be asked? **Yes**. Keep this one in mind.

> **Note:** "Can the last one be asked?" is a small question that catches a big bug. Most off-by-one mistakes show up only at the first or the last position.

### Questions about the output

- One line per question, in the order of the questions.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
marks: 23 19 25 0 21 24, question: 3   ->  25
```

**Why this example?** It is the simplest case: a roll number in the middle. Counting by hand, roll `1` is `23`, roll `2` is `19`, roll `3` is `25`.

```text
marks: 23 19 25 0 21 24, question: 6   ->  24
```

**Why this example?** It asks for the **last** roll number. Any code that is off by one will either print the wrong mark or crash here.

```text
marks: 17, question: 1   ->  17
```

**Why this example?** It is the smallest class: one student. Roll `1` is the first and the last student at the same time.

We will use the first sample for the hand run. It has a middle roll, the first roll, the last roll, a zero mark and a repeated question.

Some observations:

- We **need the marks many times**, once per question, in any order. So we must **store** them. Reading them once and throwing them away is not enough.
- The roll number tells us **exactly where** the mark is. We never need to search.
- The answer for a roll number never changes, so a repeated question is not a special case.

### Brute force

The most direct idea copies what a person does with a paper register: for each question, start at roll `1` and count down the list until you reach roll `r`.

```python
for r in questions:
    roll = 1
    for m in marks:
        if roll == r:
            print(m)
        roll += 1
```

This is correct. But for every question it walks through up to `n` marks. With `n` and `q` both up to `5·10^4`, that is up to `2.5·10^9` steps, which is far too slow.

### Optimal

An array can jump straight to any box. If we put each mark in the right box, a question is just one look.

Roll `1` goes in box `0`, roll `2` in box `1`, roll `3` in box `2`. The pattern: **roll `r` lives in box `r - 1`.** So:

```python
def mark_of(a, r):
    return a[r - 1]
```

Let's run it by hand on the first sample, starting from index 0. The array is `a = [23, 19, 25, 0, 21, 24]`, boxes `0` to `5`.

- Question `3`: box `3 - 1 = 2`, `a[2] = 25`. Print `25`.
- Question `1`: box `1 - 1 = 0`, `a[0] = 23`. Print `23`.
- Question `6`: box `6 - 1 = 5`, `a[5] = 24`. Print `24`. Box `5` is the last box, so we are safe.
- Question `4`: box `3`, `a[3] = 0`. Print `0`.
- Question `3`: box `2` again, `25` again.

A wrong turn worth seeing: many people first write `a[r]`. On question `3` it reads `a[3] = 0` instead of `25`: the next student's mark. On question `6` it reads `a[6]`, a box that does not exist. In Java this throws `ArrayIndexOutOfBoundsException`, and the program stops. In C++ there is no check: it reads whatever memory is there and prints garbage. **Lesson: when the story counts from 1 and the array counts from 0, write the `- 1` in one place and test the last position.**

> **Note:** Making the array one box bigger "to be safe" does not fix `a[r]`. The crash goes away, but every answer is still the next student's mark, and roll `n` reads the empty extra box.

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Do we read all `n` marks **before** the questions? Yes, into boxes `0` to `n - 1`.
- Does `markOf` use `r - 1`? Yes, and for `r = n` that is box `n - 1`, which exists.
- Do we print one line per question? Yes, `q` lines.
- Is the output fast? We collect the lines and print them once.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: for each question, the pointer jumps to box `r - 1` and the mark is printed.

[[visual:roll-call-dry-run]]

### What is the time complexity?

Reading the marks is `O(n)`. Each question is one array look, `O(1)`. So the time complexity is `O(n + q)` overall, compared with `O(n·q)` for the brute force.

### What is the space complexity?

`O(n)` for the array of marks. We need it, because every question can ask about any student.

### Interesting observations

- Storing the data once turned a search into a **direct jump**. This is the main power of an array.
- The `- 1` is a translation between two ways of counting: people count from `1`, arrays from `0`.
- The bug `a[r]` is wrong on almost every question, but it **crashes** only on the last roll. A test that never asks for roll `n` can make the bug look like a small wrong answer instead of a crash.

### Common mistakes

- Reading `a[r]` instead of `a[r - 1]`.
- Answering each question while reading the marks, before all marks are stored.
- Reading the questions into the same array as the marks.
- Printing the roll number instead of the mark.

### Edge cases our tests check

One student, two students, roll `n` asked many times, roll `n` never asked, every roll from last to first, all marks equal, many zero marks, and long inputs with `5·10^4` students and `5·10^4` questions.

### Interview follow-ups

- "What if roll numbers started at `101`?" Then roll `r` lives in box `r - 101`. The idea is the same: subtract the first number.
- "What if a roll number outside `1..n` could be asked?" Check `1 <= r && r <= n` before looking, and print a message otherwise.

**Reflection links a new idea to an old one: an array index is just a position number, and changing from a story number to an index is one subtraction.**
