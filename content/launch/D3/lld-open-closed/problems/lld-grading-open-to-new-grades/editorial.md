## Problem

**Let a school add grades without another change in `GradePolicy`.**

```text
Input          Output
4              a
grade 80       d
atleast d 33   f
grade 35
grade 20
```

80 fits `a`. After `d` is added, 35 fits it, and 20 fits no grade, so the answer is `f`.

## Understand The Problem

- A `Grade` answers two things: what it is called and whether it fits.
- The order of asking is part of the policy, not of a grade: the newest comes first.
- `f` is no grade in the list. It is the answer when the list has none.

> **Note:** This is the open/closed principle: open to new grades, closed to changes in the class.

## Coming Up With The Solution

### Example 1: a class test with a grace grade

Add `Between` with the name `grace` for 36 to 41. For 38 marks the policy asks `grace` first, and it fits. For 45 it asks `grace`, `a` and `b`, which do not fit, and then `c`, which does.

**Why this example?** One new object changed the answer for 38, and no old line was touched.

### Brute force

Write one more `if` at the top of the chain for each new grade. This works, but the class changes every time, `names` must be changed too, and a grade that the program makes while it runs cannot join.

### Optimal

Turn today's grades into three `AtLeast` objects and put them in the same list as all later ones. Then `gradeOf` is one loop from the newest to the oldest, and `names` is the same walk. There is no second path for old grades, so both methods always agree.

```text
        «interface»
           Grade <--------------- GradePolicy
        name, fits        3..*    addGrade, gradeOf, names
         ^      ^
         |      |
     AtLeast  Between (the program's)
```

## Writing The Solution

Make one `GradePolicy`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(g) for a question and the extra space is O(g).

Common mistake: Keeping the old `if`s and adding a list beside them. Then there are two places that decide a grade, and the order between them goes wrong.

**When the next request is one more of the same, make it an object in a list.**
