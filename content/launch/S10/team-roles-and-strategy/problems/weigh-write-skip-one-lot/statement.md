`n` lots are cleared in a fixed order by two workers. The first **weighs** lot `i` in `a[i]` minutes. Then the second **writes** its bill in `b[i]` minutes.

Both work on one lot at a time and keep the order. The first worker starts at minute `0` and never needs to wait. The second can start a bill only when that lot is weighed and the previous bill is done.

**Drop exactly one lot so that the last bill is finished as early as possible.** A dropped lot needs no weighing and no bill. If several lots give the same minute, drop the one with the smallest number.

Write the function `skipOne(a, b)` (in Python and C: `skip_one`) that returns the finishing minute and the number of the dropped lot.
