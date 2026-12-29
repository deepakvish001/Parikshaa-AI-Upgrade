You get `q` road reports between `n` villages, one after another. After **each** report, find the cheapest total cost to connect all villages.

- Each report names one more road that **can** be repaired, with its repair cost `c`.
- No road can be used before it is reported.

**After each report, give the smallest total cost that connects all `n` villages, using only the roads reported so far.** If they cannot all be connected yet, the answer is `-1`. A newer report may make an older plan cheaper.

Write the function `afterReports(n, reports)` (in Python and C: `after_reports`) that returns the `q` answers.
