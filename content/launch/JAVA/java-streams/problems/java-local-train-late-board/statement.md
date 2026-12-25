A station board collects the delays, in minutes, of local trains. It also has a **grace**, the minutes that are forgiven; at the start it is `0`.

A **report** with a number `low` lists, in the order they were added, the delays `d` with `d >= low + grace`. A report is only a plan when it is made:

- `low` is fixed when the report is made.
- The delays and the grace are those at the moment the report is **run**.
- A report can be run only once.

**Write the class `LateBoard`** with `void add(int d)`, `void setGrace(int g)` and `Stream<Integer> report(int low)`.

The program keeps every stream you return and runs it later. A stream that was already run throws `IllegalStateException`, and the program then prints `used`.
