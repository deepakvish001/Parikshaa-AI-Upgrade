At the school tuck shop, the billing machine adds the entries of a slip from left to right with `+`: it starts with the first entry and does `total = total + next`. Some entries are numbers and some are strings of digits, so the printed total can be strange.

**Write the function `audit(parts)`** that returns an array of three things:
1. the machine's result, exactly as JavaScript's `+` builds it;
2. the true total: the sum of all entries as numbers;
3. the position (counting from `1`) of the entry at which the machine's running result **first became a string**, or `0` if it never did.

A string entry has only digits, such as `"20"` or `"007"`. A number entry is a whole number and may be negative. The program around your function is written for you.
