**Rewrite the class `GradePolicy` and write the class `AtLeast`**, so that a school can add a new grade without anybody opening `GradePolicy` again.

The starter's `GradePolicy` works today: `a` from 75 marks, `b` from 60, `c` from 40, and `f` for the rest. Its grades are a chain of `if`s, so there is no place for a new one.

The interface `Grade` is given. `name()` is the grade's name, and `fits(marks)` says whether these marks may get it.

- `AtLeast(name, least)` is a `Grade`: it fits when `marks` is `least` or more.
- `GradePolicy()` starts with today's three grades and has three methods:
  - `addGrade(grade)` adds a grade.
  - `gradeOf(marks)` returns the name of the first grade that fits, or `f` when none fits.
  - `names()` returns the list of the names of all grades, in the order they are asked. `f` is not in it.

**The newest grade is asked first**, and the three grades of today come last, in the order `a`, `b`, `c`. Two grades may have the same name; both stay.

Each policy has its own grades. The program around your classes also adds grades of a class of its own, `Between`, which fits from one mark up to another.

In Python the methods are `add_grade` and `grade_of`.
