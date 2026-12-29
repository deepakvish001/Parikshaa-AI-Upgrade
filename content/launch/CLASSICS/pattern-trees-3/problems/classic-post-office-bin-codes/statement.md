Add up the numbers spelled by every path from the top of a binary tree to a leaf. Bin `1` is at the top. Below a bin there can be a **left** bin, a **right** bin, both, or none. A bin with no bin below it is an **end bin**. Every bin has one digit.

The **code** of an end bin is the number you read going from bin `1` down to it, writing the digits one after another. A code can start with zeros, and it can be very long.

**Find the sum of the codes of all end bins, modulo `1000000007`** (a prime number).

Write the function `codeTotal(n, digit, left, right)` (in Python and C: `code_total`) that returns this sum. `left[i]` and `right[i]` are the bins below bin `i`, or `0` when there is none.
