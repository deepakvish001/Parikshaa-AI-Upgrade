At the nets, two bowlers bowl one ball each in turn, and every ball's speed is added at the end of one linked list. The spinner starts, so his balls sit at the odd places `1, 3, 5, ...`. The pacer's balls sit at the even places `2, 4, 6, ...`.

The spinner is warming up: his speeds **never go down**. The pacer is getting tired: his speeds **never go up**.

**Sort the whole list from the slowest ball to the fastest and return its new first node.** Do it in `O(n)` time with only a few extra variables: change the `next` links, do not copy the speeds into an array inside the function.

Write the function `sortReadings(head)` (in Python and C: `sort_readings`).
