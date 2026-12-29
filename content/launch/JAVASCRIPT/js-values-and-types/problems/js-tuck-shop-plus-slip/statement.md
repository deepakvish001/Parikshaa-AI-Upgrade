**Write the function `audit(parts)`** that returns an array of three things:
1. the result of adding the entries from left to right exactly as JavaScript's `+` does: start with the first entry, then `total = total + next`;
2. the true total: the sum of all entries as numbers;
3. the position (counting from `1`) of the entry at which the running result **first became a string**, or `0` if it never did.

A string entry has only digits, such as `"20"` or `"007"`. A number entry is a whole number and may be negative. The program around your function is written for you.
