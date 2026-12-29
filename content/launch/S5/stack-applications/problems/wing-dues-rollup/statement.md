`n` students form a tree: person 1 is the head, everyone else has one senior, and student `i` collected `d_i` rupees. A student asks juniors to report **one by one, in increasing order of number**, and reports only after **all** of them. They report their **total**: own `d_i` plus the juniors' totals. With no juniors they report at once. The head reports last.

**Print every report in the order it happens: student number and total.**

Write a function `reportOrder(n, kids, dues, par)` (in Python and C: `report_order`), where `kids[v]` lists the juniors of `v` in increasing order. The chain can be `4 · 10^4` long, so **use your own stack instead of recursion**. Totals can reach `4 · 10^10`: use 64-bit integers (`long long` in C++ and C, `long` in Java).
