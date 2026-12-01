## Problem

**A school turns marks from 0 to 100 into a grade letter. For each student, print the grade, using a function `gradeOf(marks)` that returns one character.**

```text
Input   Output
5       A
92      B
75      C
74      D
40      F
39
```

92 is deep inside the A band. 75 is the lowest mark that still gets a B, while 74 just misses it and gets a C. 40 is the lowest D, and 39 gets an F.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. Here the most important question is about the band edges: is 90 an A or a B? One wrong answer changes the output for every student who sits exactly on an edge.

Let's break the statement into its **key parts**:

- We get `t` **students**, one mark per line.
- Every mark is a **whole number from 0 to 100**.
- There are **five bands**, and every mark falls in **exactly one** of them:

| Marks | Grade |
|---|---|
| 90 to 100 | A |
| 75 to 89 | B |
| 60 to 74 | C |
| 40 to 59 | D |
| 0 to 39 | F |

- Both ends of a band are **inside** the band. 90 is an A and 89 is a B.
- We print **only the letter**, one per line.
- The problem asks for **one function**, `gradeOf`, that takes the marks and gives back a letter. The loop over the students stays in `main`.

Before any logic, let's write the shape of the code we will fill in:

```cpp
char gradeOf(int marks) {
    // return 'A', 'B', 'C', 'D' or 'F'
}
```

We don't know the body yet. But we know what goes in (one whole number), what comes out (one character), and that `main` will call it once per student.

### Questions about the marks

- Can marks be negative? **No**. The smallest mark is 0.
- Can marks be more than 100? **No**.
- Can marks have a decimal part, like 89.5? **No**. They are whole numbers, so an `int` is enough.
- How many students? **Up to 5·10^4**, so we need one quick decision per student.

### Questions about the output

- Is the letter a capital? **Yes**: `A`, `B`, `C`, `D` or `F`.
- Is there a grade `E`? **No**. The school skips it, so after `D` comes `F`.
- One line per student, in the order of the input.

> **Note:** "Is the edge inside the band?" looks like a tiny question. In this problem it is almost the whole problem. Every bug we will see below is a bug at an edge.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
92   ->  A
```

**Why this example?** It is the easy case: the mark sits in the middle of the A band, far from any edge, so any sensible code gets it right.

```text
75   ->  B
74   ->  C
```

**Why this example?** These two marks sit on both sides of one edge. If our code gets both right, the edge between B and C is correct.

```text
100  ->  A
0    ->  F
```

**Why this example?** These are the two ends of the whole range. Code that forgets that 100 is allowed, or that 0 is allowed, breaks here.

Some observations:

- The bands **do not overlap** and **leave no gaps**. Every mark from 0 to 100 has exactly one letter.
- So the only real work is to find **which band** the mark is in.
- There are only 5 bands, so each student needs at most 4 comparisons. That is constant work.

### Brute force

The most direct idea is to copy the table into code. For every band, check both of its ends:

```python
def grade_of(marks):
    if 90 <= marks <= 100:
        return "A"
    if 75 <= marks <= 89:
        return "B"
    if 60 <= marks <= 74:
        return "C"
    if 40 <= marks <= 59:
        return "D"
    return "F"
```

This is correct, and because each check has both ends, the order of the checks does not matter. But we wrote every edge twice: 89 and 90, 74 and 75, and so on. Each copy is one more chance to type a wrong number. Writing 99 instead of 100 in the first line is enough to give the class topper an F.

### Optimal

Let's use the order of the bands. If we check from the **top band down**, then when we reach a check, we already know the mark is below every band above it. So each band needs only its **lower edge**:

```python
def grade_of(marks):
    if marks >= 90:
        return "A"
    if marks >= 75:
        return "B"
    if marks >= 60:
        return "C"
    if marks >= 40:
        return "D"
    return "F"
```

**Key insight: a `return` ends the function. Once a check is true, the later checks never run, so every later check can assume "the mark is below the bands above".** Each edge appears once, and there is no upper edge left to get wrong.

Let's run it by hand on 74, starting from the first check:

- `74 >= 90`? No. Go on.
- `74 >= 75`? No. Go on.
- `74 >= 60`? Yes. Return `C`. The function stops here, and `74 >= 40` is never asked.

And on 75: `75 >= 90` is no, `75 >= 75` is **yes**, so we return `B`. The `=` in `>=` is what keeps 75 inside the B band.

> **Note:** Follow the `return`. It does not only give back a value; it also leaves the function at once. That is why the order of the `if` lines matters here.

A wrong turn worth seeing: write `>` instead of `>=`. Then 90 asks `90 > 90`, which is false, and the topper gets a B. Marks 75, 60 and 40 go wrong in the same way, and every other mark is still right. **Lesson: a bug at an edge hides from random tests. Test the edge itself and its two neighbours.**

A second wrong turn: check the bands from the **bottom up** with the same `>=` lines. Then `marks >= 40` comes first and catches every mark from 40 to 100, so almost everyone gets a D. **Lesson: when each check has only one edge, the order of the checks is part of the logic.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does `gradeOf` return a letter on **every** path? Yes: four `return` lines inside `if`, and a last `return 'F'` for everything below 40.
- Are the checks in order from the top band to the bottom band? Yes: 90, 75, 60, 40.
- Is every check `>=`, not `>`? Yes.
- Do we print one letter per line, for all `t` students? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking about the edges.

## Testing / Reflection

Let's watch the code on the first sample: each mark that is read, the letter that `gradeOf` gives back, and what is printed.

[[visual:report-card-dry-run]]

### What is the time complexity?

Each student needs at most 4 comparisons, so it is `O(1)` per student and the time complexity is `O(t)` overall.

### What is the space complexity?

`O(1)` extra for the logic. We keep the output text, which is `O(t)` characters.

### Interesting observations

- The order of the `if` lines carries information. Because of the earlier `return` lines, the check `marks >= 60` really means "60 to 74".
- Fewer numbers in the code means fewer places for a typo. The optimal version has 4 numbers; the brute force has 8.
- `gradeOf` knows nothing about students, loops or input. It does one job, so we can test it alone with a handful of marks.

### Common mistakes

- `>` instead of `>=`: wrong exactly at 90, 75, 60 and 40.
- Checking from the bottom band up: almost every mark becomes a D.
- Writing the A band as 90 to 99: a perfect 100 falls through to F.
- Forgetting the last `return` in C++ or Java. Java refuses to compile; C++ may compile and print garbage for marks below 40.

### Edge cases our tests check

Every edge (90, 75, 60, 40) and both of its neighbours, the two ends 0 and 100, a single student, a class where everyone has full marks, and long inputs of 50,000 students made only of edge marks.

### Interview follow-ups

- "What if the school changes the bands every year?" Keep the lower edges in a list, `[90, 75, 60, 40]`, with the letters beside them, and loop over the list from the top.
- "What if marks can be 89.5?" Then first decide whether 89.5 rounds up, and write that rule into `gradeOf`.

**Reflection links a new idea to an old one: an `if` chain inside a function, checked from the top, is the same if-else ladder you wrote in S1, but now it has a name and can be reused.**
