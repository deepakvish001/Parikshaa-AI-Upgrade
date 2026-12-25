A library sets out reading desks in batches. Every desk has three parts: a chair, a lamp and a book stand. The helper class `Part` is written for you: making a `Part` prints `in <label>`, and destroying it prints `out <label>`.

**Write the class `ReadingDesk`** with the constructor `ReadingDesk(const string& id)`. It has three `Part` members with the labels `<id>.chair`, `<id>.lamp` and `<id>.stand`.

- A new desk brings its chair first, then its lamp, then its stand. After all three it prints `open <id>`.
- A desk that is removed first prints `close <id>`, and then its parts go in the reverse order of their arrival.

The program around it keeps all desks of one batch alive together, as local variables, and removes them when the batch ends. After each batch it prints `---`.
