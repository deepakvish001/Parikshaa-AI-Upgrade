The hostel mess keeps each student's month in one number called the pass. Days are numbered `0` to `30`, and bit `d` of the pass is `1` if the student will eat on day `d`.

A student now sends a new plan for the days `i` to `j`, both included. The plan is a number `new`: its bit `0` is for day `i`, its bit `1` for day `i + 1`, and so on up to day `j`.

**Replace the bits `i` to `j` of the old pass with the plan, and leave every other bit as it was.** A day of the field where the plan has `0` must become `0`, even if it was `1` before. You get `t` separate cases.

Write the function `putDays(old, new, i, j)` that returns the new pass for one case. In Python and C its name is `put_days`. In Java, C++ and JavaScript the second argument is called `plan`.
