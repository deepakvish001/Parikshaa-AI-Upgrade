Some bugs have nothing to do with your idea. The algorithm is right, and the verdict is still Wrong Answer, or a crash on test 17. The cause is a rule of the language: a number that does not fit, a size that cannot be negative, a `%` that keeps the sign, 2 objects that are equal but not the same.

The samples are small, so they pass. The big hidden tests are where an `int` runs out, a list is empty, or a value goes below 0. This chapter shows the traps that cost the most in C++ and Java, what each one really prints on our machine (GCC 13 and OpenJDK 21 on Linux), and 1 safe habit for each. At the end you get a checklist for every submit.

> **Note:** Some C++ traps are **undefined behaviour** (UB): the language promises nothing. We show what GCC printed for them only as text, never as lesson code. Another compiler, or other flags, may print something else or crash.
