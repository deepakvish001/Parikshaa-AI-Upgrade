A library is scanning `n` old books, numbered `0` to `n-1`. It has `k` scanners, so **at most `k` books can be in the scanners at the same time**.

**Write `async def scan_all(n, k, scan)`.** `await scan(i)` scans book `i` and returns its catalogue code. Some books jam the scanner: then `scan(i)` raises `Jam`, and the code of that book is `-1`. Return a list of the `n` codes, in the order of the books.

Books must enter the scanners in the order of their numbers. A waiting book must enter **as soon as** a scanner is free: do not wait for the other scanners.

The program around your function moves its own clock, with no real waiting. It prints the most books that were inside at once, the time at which each book entered, and your list.
