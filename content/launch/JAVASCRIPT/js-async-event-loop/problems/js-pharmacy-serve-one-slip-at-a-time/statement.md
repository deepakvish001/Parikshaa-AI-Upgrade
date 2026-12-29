**Write `async function serveQueue(slips, store)`**, which serves medicine slips against a slow stock register. `slips` is an array of `{ med, qty }`. The register has two async calls:

- `store.read(med)` resolves to the strips left.
- `store.write(med, left)` saves a new count.

Serve the slips in queue order. A slip is served only when at least `qty` strips are left; then save the smaller count. Otherwise the count does not change. Return an array with `true` (served) or `false` for every slip. When your function resolves, every write must already be finished.

The program around your function is written for you. A call that was started **later** may finish **earlier** than one still waiting.
