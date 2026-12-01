Same ideas; different contracts and different hidden costs.

**C++:** write `sort(a.begin(), a.end(), cmp)`, where `cmp` is a lambda or a function that returns `true` when the first argument must come first. Writing `<=` in `cmp` is undefined behaviour: a runtime error, a hang or a wrong answer. Use `stable_sort` when ties must keep their input order. `sort` is O(n log n) on every input, so crafted tests cannot slow it down.

**Java:** `Arrays.sort(int[])` (and `long[]`, `double[]`) is a **dual-pivot quicksort**. On Java 8 and Java 11 a crafted **anti-quicksort** test can push it to O(n²): about 10^10 steps for n = 2 · 10^5, a sure Time Limit Exceeded. Since JDK 14 the primitive sort falls back to heap sort when the recursion gets too deep, so it stays O(n log n); JDK 21, for example, has this guard. Judges often still run Java 8 or 11, so keep a safe habit whatever the version:

- **shuffle the array first** (a random order breaks the crafted pattern), or
- sort an **`Integer[]` or a `List<Integer>`**: TimSort, always O(n log n), but boxing costs time and memory, or
- **encode into `long[]`**, for example `value · 10^6 + index`, which is still a primitive sort, so shuffle it too.

`Collections.sort` and every object sort are **stable**. `(a, b) -> a - b` overflows for large values: write `Integer.compare(a, b)`. A comparator that breaks the contract can make TimSort throw "Comparison method violates its general contract!".

> **Note:** A Java comparator on `Integer` objects unboxes on every call, so sorting 10^6 `Integer` values can be several times slower than sorting an `int[]`.
