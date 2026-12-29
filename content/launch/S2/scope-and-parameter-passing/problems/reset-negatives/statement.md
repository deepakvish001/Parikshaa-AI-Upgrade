You get mess card balances in rupees. A **negative** balance means money is owed. **Every negative balance becomes 0**, and balances of 0 or more stay as they are. Also find **how many balances were changed**.

Write the function `resetNegatives(a)`. It gets the array `a` of balances and must **change the caller's array in place**: every negative value becomes 0. It **returns** how many values it changed. The program around it reads the input, calls `resetNegatives(a)` once, prints the returned count on the first line and the array on the second line with single spaces.

A balance of exactly 0 is **not** negative: it is not changed and not counted. If nobody owes money, print 0 and the balances as they are.
