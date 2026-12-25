A bicycle factory has a round table with `n` wheel stands. Stand `i` is next to stands `i-1` and `i+1`, and stand `n` is also next to stand `1`. Stand `i` needs `a[i]` minutes of spoke work.

The table has `k` robot arms. In one minute each arm can do one minute of work at one stand, or rest. No stand can get two arms in the same minute, and **two neighbouring stands cannot be worked on in the same minute**, because the arms would hit each other. The work of a stand may be split into any separate minutes, and arms may move freely between minutes.

**Find the smallest number of minutes in which all the work can be finished.**

Write the function `minMinutes(n, k, a)` (in Python and C: `min_minutes`).
