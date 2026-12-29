Find the total amount a porter is paid for carrying water cans to every lane end of a binary tree of houses.

- From a house go at most a left lane and a right lane, each to one more house.
- A house with no lane going on is a **lane end**. The number there is the cans it needs.
- **Each can** costs 1 rupee for **every left lane** on the way from the top house to that lane end. Right lanes are free.
- Other houses need no cans.

**Return the total in rupees.**

Write the function `porterBill(root)` (in Python and C: `porter_bill`) that returns it. `root` is the top node; the tree is already built for you from the input.
