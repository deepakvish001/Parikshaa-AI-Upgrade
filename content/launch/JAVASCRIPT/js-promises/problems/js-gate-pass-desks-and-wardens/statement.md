A gate pass request travels along a line of tables in the hostel office. It carries a number of points, `start` at first. A table is a **desk** or a **warden**.

**Write the function `runDesks(start, stages)`.** Each stage is `{kind, run}`; `run` may return a number, return a promise, or throw.

- While the request is healthy, a `"desk"` stage runs with the points and its result is the new points. Wardens are skipped.
- When a stage throws or its promise rejects, the request is in trouble. Desks are now skipped, until a `"warden"` stage runs with the **error**. If the warden returns, the request is healthy again with that result. If the warden throws, the trouble goes on with the new error.

Return a promise that fulfils with the final points, or rejects with the last error.
