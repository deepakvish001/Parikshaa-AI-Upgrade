## Problem

**We get a list of marks. A function `addBonus(marks)` must add 5 to every mark below 40 inside the caller's own array, and return how many marks it changed. `main` prints the array and then the count.**

```text
Input                       Output
8                           43 72 20 40 44 5 55 41
38 72 15 40 39 0 55 36      5
```

Five marks are below 40 and each gets 5 more. The 40 stays, because 40 is not below 40.

## Understand The Problem

Let's not jump to code. If we first understand the problem with a system, we make fewer mistakes later.

> **Note:** In an interview, ask your questions before you write code. "Is the count decided before or after the change?" is exactly the kind of question that saves a wrong answer.

Let's break the statement into its **key parts**:

- We get `n` **marks**, each from 0 to 100.
- The function does **two jobs**: it **changes the caller's array**, and it **returns a count**. The change travels through the array; the count travels through `return`.
- "Below 40" means **strictly less than 40**. 40 itself does not change.
- The decision uses the **old mark**. This is important: 38 becomes 43, and it still counts as changed.

Before any logic, let's write the shape of the code we will fill in:

```cpp
int addBonus(vector<int>& marks) {
    int changed = 0;
    // for every box: if the old mark is below 40, add 5 and count it
    return changed;
}
```

We don't know the loop yet. But we know `marks` is **`main`'s own vector** because of the `&`, and `changed` is a **local variable** that lives only inside the function until we return it.

### Questions about the list

- Can it be empty? **No**. At least 1 student.
- How long? **Up to 10^5 students.**
- Can two marks be equal? **Yes**. Each box is decided on its own.

### Questions about the marks

- Range? **From 0 to 100.** After the bonus, at most 44 for a changed mark.
- Can a mark be exactly 40? **Yes**. It does not change.
- Can a mark jump over 40 because of the bonus? **Yes**. Any mark from 35 to 39 does.

> **Note:** When a rule says "if X, change it", always ask whether X is checked on the old value or the new one. The two answers give different programs.

### Questions about the output

- Line 1: all marks, single spaces. Line 2: the count, which can be 0.

Now we understand the input and the output. Let's find the solution.

## Coming Up With The Solution

Let's look at a few examples first.

```text
38 72 15 40 39 0 55 36   ->  43 72 20 40 44 5 55 41 / 5
```

**Why this example?** It has marks below, on and above 40, a 0, and two marks (38 and 39) that cross 40 after the bonus.

```text
40 41 90 100             ->  40 41 90 100 / 0
```

**Why this example?** Nobody changes. The list comes back as it was and the count is 0.

```text
35 36 37                 ->  40 41 42 / 3
```

**Why this example?** Every mark jumps to 40 or more. A program that checks after the change counts 0 here instead of 3.

We will use the first example for our hand run. It covers every kind of mark in eight boxes.

Some observations:

- Each box is decided by **its own old value** only.
- The change and the count happen for **exactly the same boxes**. So they belong in **the same `if`**.
- Once we change a box, we never look at it again.

### Brute force

The most direct idea: keep the old list, build a new list with the bonus, then count the boxes where the two lists differ.

```python
new = []
for m in old:
    if m < 40:
        new.append(m + 5)
    else:
        new.append(m)
changed = 0
for k in range(n):
    if new[k] != old[k]:
        changed += 1
```

This is correct: a changed box always differs from its old value, because the bonus is never 0. But it uses a second list of `n` marks and two loops, and the caller's list itself never changes.

### Optimal

One pass over the caller's array, with the change and the count in the same `if`:

```python
def add_bonus(marks):
    changed = 0
    for i in range(len(marks)):
        if marks[i] < 40:
            marks[i] += 5
            changed += 1
    return changed
```

Let's run it by hand on `38 72 15 40 39 0 55 36`, starting from index 0:

- `i = 0`: `38 < 40`, so `marks[0] = 43`, `changed = 1`.
- `i = 1`: `72 < 40` is false. Skip.
- `i = 2`: `15 < 40`, so `marks[2] = 20`, `changed = 2`.
- `i = 3`: `40 < 40` is false. Skip.
- `i = 4`: `39 < 40`, so `marks[4] = 44`, `changed = 3`.
- `i = 5`: `0 < 40`, so `marks[5] = 5`, `changed = 4`.
- `i = 6`: `55 < 40` is false. Skip.
- `i = 7`: `36 < 40`, so `marks[7] = 41`, `changed = 5`.

The function returns `5`, and `main`'s array is now `43 72 20 40 44 5 55 41`.

A wrong turn worth seeing: some people write the change in one `if` and the count in a second `if` below it: `if marks[i] < 40: marks[i] += 5` and then `if marks[i] < 40: changed += 1`. The second check sees the **new** mark. On box 0 it sees 43, so 38 is changed but not counted. On our example 36 becomes 41 and is missed too: it counts only 15 and 0 and returns 2 instead of 5. **Lesson: when a change and a count depend on the same condition, decide once, then do both inside that one `if`.**

## Writing The Solution

If the examples and the plan are done, this part is easy. Some sanity checks before we write:

- Does the C++ parameter have `&`? Yes.
- Is the test `< 40`, not `<= 40`? Yes.
- Are `marks[i] += 5` and `changed++` inside the same `if`? Yes.
- Does `changed` start at 0, and is it returned? Yes.

[[code-tabs]]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the code on the first sample: each frame is a mark below 40 that gets its bonus, and the count goes up with it.

[[visual:add-bonus-dry-run]]

### What is the time complexity?

One loop over `n` marks, a constant amount of work each, so the time complexity is `O(n)`.

### What is the space complexity?

`O(1)` extra: just `i` and `changed`. The brute force kept a second list, `O(n)`.

### Interesting observations

- One function can give back two kinds of answer: a changed array **and** a return value.
- `changed` is local. Each call starts it at 0 again, and `main` only sees it through `return`.
- In C++ without `&`, the count is still right. Only the printed marks are wrong, which makes this bug easy to miss.

### Common mistakes

- No `&` in C++, so the bonus goes into a copy.
- Checking "below 40" again after the change, so 35 to 39 are not counted.
- `<= 40` instead of `< 40`, so 40 also gets the bonus.

### Edge cases our tests check

One student, a mark of exactly 40, marks from 35 to 39, every mark 0, nobody below 40, everyone below 40, and `100000` students.

### Interview follow-ups

- "Do not let a mark pass 40 because of grace: give only as much as needed, up to 5." Then the new mark is the smaller of `old + 5` and 40; the count is the same.
- "Also return the total grace marks given." Add a second answer: a reference parameter in C++, or return an array of two numbers in Java.

**Reflection links a new idea to an old one: counting inside a loop is old, and the new care is to count with the value you had before you changed it.**
