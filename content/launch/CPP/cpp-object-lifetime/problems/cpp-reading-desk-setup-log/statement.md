Write the class `ReadingDesk` with the constructor `ReadingDesk(const string& id)` and three `Part` members labelled `<id>.chair`, `<id>.lamp` and `<id>.stand`.

The class `Part` is written: making one prints `in <label>`, destroying it prints `out <label>`.

- A new desk brings its chair first, then its lamp, then its stand. After all three it prints `open <id>`.
- A desk that is removed first prints `close <id>`, and then its parts go in the reverse order of their arrival.

The program keeps all desks of one batch alive together, as local variables, and removes them when the batch ends. After each batch it prints `---`.
