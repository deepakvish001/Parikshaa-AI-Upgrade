Every student of a hostel in Bhopal has a mess card with a balance in rupees. A positive balance is money left on the card. A **negative** balance means the student **owes** the mess money. A balance can also be exactly 0.

Before the Holi break, the warden Iqbal sir announces: **every negative balance is forgiven and becomes 0**. Balances of 0 or more stay as they are. He also wants to know **how many balances were forgiven**.

Write the function `resetNegatives(a)`. It gets the array `a` of balances and must **change the caller's array in place**: every negative value becomes 0. It **returns** how many values it changed. The program around it reads the input, calls `resetNegatives(a)` once, prints the returned count on the first line and the array on the second line with single spaces.

A balance of exactly 0 is **not** negative: it is not changed and not counted. If nobody owes money, print 0 and the balances as they are.
