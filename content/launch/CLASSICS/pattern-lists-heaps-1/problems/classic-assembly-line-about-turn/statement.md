The students of a school stand in one line for the morning assembly. The line is a **doubly linked list**. Each student is a node with a number from `1` to `n`, and remembers two students: `prv[i]`, the one just ahead, and `nxt[i]`, the one just behind. `0` means nobody.

The sports teacher shouts "about turn". Now the last student must be at the front.

**Reverse the list by changing the links of the students, and return the new front.**

Write the function `reverseList(head, prv, nxt)` (in Python and C: `reverse_list`). `head` is the present front. The program then reads the roll numbers twice: from your new front along `nxt`, and from the old front (now the last) along `prv`. Both walks must be right.
