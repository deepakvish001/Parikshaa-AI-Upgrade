Sort a linked list of ball speeds in which the odd places and even places are each already ordered.

- Balls at the odd places `1, 3, 5, ...` have speeds that **never go down**.
- Balls at the even places `2, 4, 6, ...` have speeds that **never go up**.

**Sort the whole list from the slowest ball to the fastest and return its new first node.** Do it in `O(n)` time with only a few extra variables: change the `next` links, do not copy the speeds into an array inside the function.

Write the function `sortReadings(head)` (in Python and C: `sort_readings`).
