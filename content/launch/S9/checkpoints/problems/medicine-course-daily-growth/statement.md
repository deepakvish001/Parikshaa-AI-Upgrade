A doctor plans a course of exactly `k` days. Before the course the dose is `1` unit. On every day the dose is **multiplied by a whole number that is at least 2**. After day `k` the dose must be exactly `N` units.

Two plans are different if on some day they multiply by different numbers.

**Count the different plans.** Print the count modulo `1000000007`. There are `q` such questions.

Write the function `coursePlans(N, k)` (in Python and C: `course_plans`) that returns the count for one question.
