A laboratory has `a` chemists and `b` machines. Today's list has `e` tests. Each test needs one fixed chemist and one fixed machine, and it takes exactly one hour. The same chemist and machine may meet for several tests.

In one hour a chemist can do at most one test, and a machine can serve at most one test. Every running test also needs its own power socket, and the laboratory has only `k` sockets. So **at most `k` tests can run in the same hour**.

**Find the smallest number of hours in which all tests can be done, and give one such plan**: for every test, the hour in which it runs. Hours are numbered from `1`. If several plans use the smallest number of hours, any of them is accepted.

Write the function `planTests(a, b, k, tests)` (in Python and C: `plan_tests`) that returns the number of hours and the hour of each test.
