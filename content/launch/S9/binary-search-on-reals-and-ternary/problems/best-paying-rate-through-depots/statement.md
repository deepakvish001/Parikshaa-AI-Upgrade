A courier drives a fixed road past `n` depots, numbered `1` to `n` in order. A halt at depot `i` earns `pay[i]` rupees and takes `minutes[i]` minutes. Only the time spent at halts is counted.

The run **must halt at depot 1 and at depot `n`**. From a halt at depot `i`, the next halt must be at one of the depots `i + 1` to `i + hop`, because the van needs charging that often.

The **rate** of a run is its total pay divided by its total minutes. **Find the largest rate any allowed run can have.**

Write the function `bestRate(pay, minutes, hop)` (in Python and C: `best_rate`) that returns it.
