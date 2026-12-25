A buy-and-sell chat hides long numbers, so that people do not share account or phone numbers. People try to break a number with dashes and dots, so the rule is this.

A **number block** starts at a digit and keeps growing while the next character is a digit, or is a **single** `-` or `.` with a digit right after it. So `98-76.5` is one block, but `98--76` and `98-.76` are two blocks, `98` and `76`. A letter always ends a block.

**If a block has at least `k` digits, replace every digit of it with `*`, except its last 2 digits.** Only digits are counted and replaced; letters, dashes and dots stay as they are.

Write the function `hideNumbers(message, k)` (in Python: `hide_numbers`) that returns the new message. In C, `hide_numbers` changes the message in place.
