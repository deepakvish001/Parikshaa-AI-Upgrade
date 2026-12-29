**Find the smallest number of hours in which all `e` tests can be done, and the hour of each test.** There are `a` chemists and `b` machines. Each test needs one fixed chemist and one fixed machine and takes exactly one hour. The same pair may have several tests.

In one hour a chemist does at most one test and a machine serves at most one test. There are only `k` power sockets, so **at most `k` tests run in the same hour**.

Hours are numbered from `1`. Any plan with the smallest number of hours is accepted.

Write `planTests(a, b, k, tests)` (in Python and C: `plan_tests`) that returns the number of hours and the hour of each test.
