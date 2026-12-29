Write `LateBoard` with `void add(int d)`, `void setGrace(int g)` and `Stream<Integer> report(int low)`, which collects train delays in minutes. The **grace** (minutes forgiven) is `0` at the start.

A report lists, in the order added, the delays `d` with `d >= low + grace`. It is only a plan when made:
- `low` is fixed when the report is made.
- The delays and grace are those at the moment the report is **run**.
- A report can be run only once.

The program keeps every stream you return and runs it later. A stream already run throws `IllegalStateException`, and the program then prints `used`.
