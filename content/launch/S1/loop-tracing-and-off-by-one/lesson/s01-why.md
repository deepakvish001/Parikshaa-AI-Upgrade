Loops are where most bugs live, and the most common loop bug has a name: **off-by-one**. The loop runs one time too many or one time too few. It passes small samples and fails on the edges.

The cure is a skill, not luck: **tracing**. You run the loop by hand in a table, one row per round, and you see exactly what it does. Interviewers ask you to do this aloud. In contests, a 2-minute trace finds bugs that an hour of staring does not.
