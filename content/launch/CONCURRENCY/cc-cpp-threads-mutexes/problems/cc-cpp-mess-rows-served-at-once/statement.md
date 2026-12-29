**Write the function `void serveAll(int k, const function<void(int)>& serve)`.** It runs `serve(0)`, `serve(1)`, …, `serve(k - 1)`, each in a new `std::thread` of its own.

- All `k` threads must be running together.
- `serveAll` may return only when every one of them has finished.

The program around the function is written for you. `serve(i)` adds up the rotis of row `i`. It also waits a short while for the other rows to start, so a late start is noticed. After `serveAll` returns, the program prints the total of every row, how many new threads were used, how many rows were finished, and whether all rows were being served together.
