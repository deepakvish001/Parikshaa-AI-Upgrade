At night a bus depot has `n` fare boxes in a row, and `k` clerks to count them. The boxes are cut into `k` blocks of neighbours, in order. The first `n % k` blocks have `n / k + 1` boxes each, the others `n / k`.

**Write the method `static long[] countBoxes(Meter meter, int n, int k)`.** Each block must be counted by **its own thread**. `meter.read(i)` gives the money in box `i` (from `0`); read every box exactly once, and never from the main thread. After all threads have finished, return three numbers: the money in all boxes, the number (from `1`) of the block with the most money (the **smallest** number on a tie), and the money in that block.

The program around your method is written for you. It prints your three numbers at once, and then how many different threads read boxes.
