**Find the largest rate any allowed run can have**, where the **rate** is total pay divided by total minutes.

- There are `n` depots, numbered `1` to `n` in order. A halt at depot `i` earns `pay[i]` rupees and takes `minutes[i]` minutes. Only the time spent at halts is counted.
- The run **must halt at depot 1 and at depot `n`**.
- From a halt at depot `i`, the next halt must be at one of the depots `i + 1` to `i + hop`.

Write the function `bestRate(pay, minutes, hop)` (in Python and C: `best_rate`) that returns it.
