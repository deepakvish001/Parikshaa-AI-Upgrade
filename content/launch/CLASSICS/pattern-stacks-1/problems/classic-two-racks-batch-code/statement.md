In a hospital lab, two machines print one roll of digits each. Farhan has to make a locker code of **exactly `k` digits** from the two rolls, `a` and `b`.

He may take any digit of either roll and skip the others. Digits taken from the **same roll** must stay in the order they have on that roll. Digits of the two rolls may be mixed in any way. A digit of a roll can be used once.

**Find the code that is the largest number.** The code may start with `0` only if no larger code exists.

Write the function `bestCode(a, b, k)` (in Python and C: `best_code`) that returns the code as a string of `k` digits.
