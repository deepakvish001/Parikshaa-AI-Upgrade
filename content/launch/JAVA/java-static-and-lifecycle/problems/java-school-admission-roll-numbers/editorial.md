## Problem

**How does each new student get the next roll number, while the class also remembers how many students exist?**

```text
Input       Output
4           1
join asha   2
join ravi   asha 1
show 1      2
total
```

Asha is made first, so the counter goes to `1` and she keeps it. Ravi moves the counter to `2`. Showing student `1` still gives Asha with `1`, and the total is `2`.

## Understand The Problem

- `join` makes a new object; `total` only asks a question and makes nothing.
- `total` must work before the first `join`, so it cannot belong to any one student.
- `show K` reads the number that the student got at the time of joining.

> **Note:** the names can repeat, the roll numbers never do.

## Coming Up With The Solution

### Example 1: two students and a question

Start with the counter at `0`. A student called Kabir joins: the counter becomes `1` and Kabir stores `1`. A student called Tara joins: the counter becomes `2` and Tara stores `2`. Kabir's field is still `1`, because it is his own copy. A question about the total reads the counter and answers `2`.

**Why this example?** it shows the two kinds of number side by side, the shared one and the personal one.

### Brute force

The program could count the list it keeps, but the class cannot see that list, and a student cannot find the next number by looking only at itself.

### Optimal

Declare one field `static`. A static field belongs to the class itself, so all objects read and change the same copy. The constructor adds one to it and copies the new value into an ordinary `final` field, which belongs to this one object. The method `total()` is also static, so it can be called as `Student.total()` even when no object exists.

## Writing The Solution

Make one `Student`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(q).

Common mistake: making the roll number field static too. Then there is only one roll number, and every old student shows the latest one.

**Shared by everybody means static; personal to one object means an ordinary field.**
