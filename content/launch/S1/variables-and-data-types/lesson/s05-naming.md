**Rules** (the compiler checks these):

- A name uses letters, digits and `_`. It cannot start with a digit: `seat2` is fine, `2seat` is not.
- No spaces: `total marks` is two words. Write `totalMarks` or `total_marks`.
- Capital and small letters are different: `marks` and `Marks` are two different boxes.
- You cannot use words the language keeps for itself, like `int`, `class`, `return`.

**Good habits** (people check these):

- Say what is inside: `chapatis`, `price`, `wickets`. Not `x1`, `aaa`, `temp2`.
- Short names are fine for short jobs: `a`, `b` for two inputs, `i` for a counter, `temp` for a swap.
- Be consistent. This course uses camelCase, like `perRow` and `totalMarks`.

A good name is a comment that never goes out of date. When you read your code next week, `rows * perRow` explains itself; `x * y` does not.
