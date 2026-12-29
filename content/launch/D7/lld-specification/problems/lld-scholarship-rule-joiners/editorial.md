## Problem

**Make small rules that join into larger ones and are asked in the same way.**

```text
Input                       Output
7                           yes poor near
least good marks 80
below poor income 200000
below near distance 5
not far near
all grant 3 good poor far
student 85 150000 12
check grant
```

85 is at least 80, 150000 is below 200000, and 12 is not below 5, so all three parts pass. `poor` and `near` were asked on the way.

## Understand The Problem

- Every rule answers one question, `passes`. Nobody outside needs to know what it is made of.
- The order of the list matters, because the asking stops early.
- A rule holds no student. The student comes in with each question.

> **Note:** A rule kept as an object is called a specification. Joining them in a tree is the composite pattern.

## Coming Up With The Solution

### Example 1: a hostel seat

Take `AnyOf(far, AllOf(poor, good))`. A student lives near, is poor and has good marks. `far` fails, so the inner rule is asked. `poor` passes, `good` passes, so the inner rule passes and the outer one too.

**Why this example?** The outer rule asked two parts and never noticed that one of them had parts of its own.

### Brute force

Write one function for each scholarship, full of `&&` and `||`. It works until the office wants to join conditions on its own screen. Then there is no code to change, only data, and the function has no place for it.

### Optimal

Give the plain rule and the joiners the same interface. `AllOf` and `AnyOf` copy the list and walk over it until the answer is certain; `Not` turns one answer around. The program's `Below` fits in without a change, because no class is ever asked for.

```text
              «interface»
                 Rule  <---------------------+
           passes(student)                   |
      ^       ^       ^       ^       ^      | parts
      |       |       |       |       |      |
  AtLeast   AllOf   AnyOf    Not    Below    |
              |       |       |  (program's) |
              +-------+-------+--------------+
               0..*    0..*    1
```

## Writing The Solution

Make one `AllOf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r) for a check and the extra space is O(r).

Common mistake: Keeping the list that was handed in. The rule then belongs to two owners, and it changes without anybody calling it.

**When joining two things gives the same kind of thing, you can go on joining.**
