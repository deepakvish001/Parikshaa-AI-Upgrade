**Task: the busiest cell on a ring.** n cells stand in a circle, numbered 1 to n. A token starts on cell s and makes m moves: L to the previous cell, R to the next, and the ring wraps (L from cell 1 goes to cell n). Count the visits of each cell, the start included. Print the busiest cell and its visits; on a tie, the smallest cell.

For n = 5, s = 2 and moves RRLLLL, the token is on cells 2, 3, 4, 3, 2, 1 and 5. Cells 2 and 3 tie with 2 visits, so the answer is `2 2`.

Write the checklist and the corners first. The hidden tests include m = 0 (the moves line is empty or missing), n = 1, many wraps and large ties. Use C++ or Java; the tests are the same.
