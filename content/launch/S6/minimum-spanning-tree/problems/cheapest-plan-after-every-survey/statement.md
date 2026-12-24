After a flood, survey teams are checking the countryside around `n` villages. They send `q` reports, one after another. Each report names one more road that **can** be repaired, with its repair cost `c`. No road can be used before it is reported.

After **each** report, the block office wants to know: using only the roads reported so far, **what is the smallest total cost that connects all `n` villages?** If they cannot all be connected yet, the answer is `-1`. A newer report may make an older plan cheaper.

Write the function `afterReports(n, reports)` (in Python and C: `after_reports`) that returns the `q` answers.
