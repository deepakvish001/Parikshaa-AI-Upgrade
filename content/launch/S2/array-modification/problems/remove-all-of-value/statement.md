Sunil runs a tiffin service in Indore. Every morning he writes the day's delivery route in his notebook: a row of house numbers, in the order he rides past them. A house can appear more than once, because some houses order lunch for two people and get two separate boxes.

Today house `x` has gone on a trip and cancelled every box. Sunil does not want to tear out the page. He wants to rub out every `x` on the same row and close the gaps, so the other houses keep their order.

**Remove every `x` from the route, keep the other house numbers in the same order, and print how many are left and the new route.**

Write the function `removeAll(a, x)`. It gets the array `a` of house numbers and the number `x`, and changes `a` **in place**: walk over the array with a read index, copy every value that is not `x` to the box at a write index, and move the write index on. At the end, return the write index: the new length. The program around it prints that length on line 1 and the first that many boxes of `a` on line 2, with single spaces.

House `x` may not be on the route at all; then nothing changes. If every house is `x`, the new length is 0 and line 2 is empty.
