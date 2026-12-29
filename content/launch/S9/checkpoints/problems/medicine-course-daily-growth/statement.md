**Count the different `k`-day plans that take a dose from `1` unit to exactly `N` units.** Print the count modulo `1000000007`. There are `q` such questions.

On every day the dose is **multiplied by a whole number that is at least 2**. After day `k` the dose must be exactly `N`.

Two plans are different if on some day they multiply by different numbers.

Write the function `coursePlans(N, k)` (in Python and C: `course_plans`) that returns the count for one question.
