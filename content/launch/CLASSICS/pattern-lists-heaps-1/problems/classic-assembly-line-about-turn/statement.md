Reverse a **doubly linked list** by changing its links, and return the new front. Each node is a student with a number from `1` to `n`. `prv[i]` is the one just ahead, and `nxt[i]` is the one just behind. `0` means nobody.

After the reversal, the last student must be at the front.

**Reverse the list by changing the links of the students, and return the new front.**

Write the function `reverseList(head, prv, nxt)` (in Python and C: `reverse_list`). `head` is the present front. The program then reads the roll numbers twice: from your new front along `nxt`, and from the old front (now the last) along `prv`. Both walks must be right.
