## Problem

**How do you group a roll number and two marks into one value and add the marks?**

```text
Input      Output
3          11 85
11 40 45   12 98
12 50 48   13 50
13 30 20   12
```

The three slips give 40 + 45, 50 + 48 and 30 + 20, that is 85, 98 and 50. The second is the largest, so the last line is its roll number, 12.

## Understand The Problem

- Each line of input describes one student, so it becomes one variable of type `struct Student`.
- The member names must be exactly `roll`, `maths` and `science`, because the written program uses them.

> **Note:** the program also copies a whole struct into `best` with a plain `=`.

## Coming Up With The Solution

### Example 1: one slip

Take a student with roll 21, Maths 300 and Science 120. The program writes these into `s.roll`, `s.maths` and `s.science`. It then calls `total(s)`, which reads the two marks with a dot and returns 420. The line printed is `21 420`.

**Why this example?** the marks go above 255, so the members have to be large enough, and `int` is.

### Brute force

Use three loose variables and a function that takes two numbers. It works for one student, but to remember the topper you must copy each variable by hand, and the copies can get out of step.

### Optimal

A struct makes one new type out of named members. Declare it once with the three `int` members and a semicolon at the end. A variable of that type holds all three values. The function receives the whole struct and adds `s.maths` and `s.science`. The program can keep the best student with one assignment, because assigning a struct copies every member. The time is one step per student.

## Writing The Solution

Read the input, call `total`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: choosing a small type such as `short` for the roll number; a roll number of 100000 does not fit and another number comes out.

**A struct keeps the values of one thing in one variable.**
