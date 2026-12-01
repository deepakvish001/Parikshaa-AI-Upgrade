The boys' hostel in Pune is collecting money for the Holi party. Vikram, the hostel secretary, is person 1. Every other student has exactly one senior, and following seniors from anyone always leads up to Vikram. Student `i` has collected `d_i` rupees himself.

The money is counted like this. A student asks his juniors to report **one by one, in increasing order of their numbers**, and he asks the next junior only after the current junior has reported. A student reports only after **all** his juniors have reported to him, and he reports his **total**: his own `d_i` plus the totals his juniors reported. A student with no juniors reports at once, with just his own `d_i`. Vikram starts it all and reports last.

**Print every report in the order they happen: the student's number and his total.**

Write a function `reportOrder(n, kids, dues, par)` (in Python and C: `report_order`), where `kids[v]` lists the juniors of `v` in increasing order. The chain of seniors can be `4 · 10^4` students long, so **use your own stack instead of recursion**. A total can be as large as `4 · 10^10`, so use 64-bit integers (`long long` in C++ and C, `long` in Java).
