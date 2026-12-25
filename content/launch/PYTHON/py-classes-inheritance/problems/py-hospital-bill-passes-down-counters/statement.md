A hospital builds each visit from a few counters, and the bill passes through all of them. Each counter is a class, and the program builds a new class from the chosen counters.

**Write the classes `Desk`, `Lab`, `Scan`, `Pharmacy`, `Insurance` and `Tax`.** Each has a method `total(log)` that returns rupees.

- `Desk` is the common parent. It appends `Desk` to the list `log` and returns 100.
- `Lab`, `Pharmacy`, `Insurance` and `Tax` are children of `Desk`. `Scan` is a child of `Lab`.
- Each child appends `<Name>+`, gets the amount from **the next class in the method order**, appends `<Name>-`, and returns the new amount.
- New amount from the amount `x` received: `Lab` `x + 300`, `Scan` `x + 500`, `Pharmacy` `x + 150`, `Insurance` `x - x // 5`, `Tax` `x + x // 10`.

A new child of yours may be followed by any other counter, so it cannot know who is next.
