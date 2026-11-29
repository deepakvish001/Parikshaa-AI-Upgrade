Rahul works at a bookshop on College Street in Kolkata. Every book on the front rack has a code number, and the rack is a single row from left to right.

This morning the new helper unpacked a carton and put the first `k` books on the rack in reverse order: the book that belongs first is now the `k`-th, and the book that belongs `k`-th is now first. The books after them are fine. Rahul wants to fix only that part, with his two hands, by swapping books from both ends of the part and walking inwards.

**Reverse the order of the first `k` books and print the whole rack.**

Write the function `reverseFirstK(a, k)`. It gets the array `a` of book codes and the number `k`, and changes `a` **in place**: swap `a[0]` with `a[k - 1]`, then `a[1]` with `a[k - 2]`, and walk inwards until the two indexes meet. The boxes from index `k` on must not move. It returns nothing. The program around it prints `a` after the call, on one line with single spaces.

`k` is between 1 and `n`. If `k` is 1, nothing changes. If `k` is `n`, the whole rack is reversed. Two books can have the same code; print every code, repeats too.
