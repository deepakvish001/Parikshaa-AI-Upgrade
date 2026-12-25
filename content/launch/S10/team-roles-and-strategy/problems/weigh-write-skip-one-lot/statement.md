After the auction, two members of a trading team clear `n` lots in a fixed order. Farida **weighs** lot `i` in `a[i]` minutes. Then Gopal **writes** its bill in `b[i]` minutes.

Both work on one lot at a time and keep the order. Farida starts at minute `0` and never needs to wait. Gopal can start a bill only when that lot is weighed and his previous bill is done.

The buyer allows the team to drop **exactly one** lot. A dropped lot needs no weighing and no bill.

**Choose the lot to drop so that the last bill is finished as early as possible.** If several lots give the same minute, drop the one with the smallest number.

Write the function `skipOne(a, b)` (in Python and C: `skip_one`) that returns the finishing minute and the number of the dropped lot.
