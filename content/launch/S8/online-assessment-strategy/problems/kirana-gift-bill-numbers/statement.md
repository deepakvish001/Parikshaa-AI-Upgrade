**For every gift mark `t`, find the number of the first bill at which the total sales so far reach `t` or more.**

- There are `n` bills, in order, numbered from 1.
- There are `q` marks, one per gift.
- If the total of all the bills stays below `t`, the answer is `-1`.
- Each gift is separate: many gifts may go to the same bill.

Write the function `giftBills(bill, mark)` (in Python and C: `gift_bills`) that returns one answer for each mark.
