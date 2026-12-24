A wholesale market keeps its accounts in an old currency unit, so some bill amounts are very long. The billing software stores every amount as **text**: the rupees, a dot, and exactly two digits of paise. An amount can have thousands of digits.

**Add all the bills of the day and print the exact total in the same form.** Not even one paisa may be lost.

Write the function `dayTotal(amounts)` (in Python and C: `day_total`) that returns the total as text.
