Farida travels from the top-left town to the bottom-right town of a map with `n` rows and `m` columns, moving only **right** or **down**. Each town changes her money by a number: positive means she **earns** there (a day of work), negative means she **pays** (food and stay). Her wallet holds at most `cap` rupees. Money above `cap` is **lost at once**. Her money must **never fall below 0** after any town, including the first.

**Find the smallest money she must start with**, between `0` and `cap`, so that some route works. If even a full wallet is not enough, the answer is `-1`.

Write the function `startMoney(change, cap)` (in Python and C: `start_money`) that returns it.
