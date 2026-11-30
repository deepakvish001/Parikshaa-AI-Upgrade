The idea is the same: write once, fill in `T` later. How each language does it is very different.

| | C++ templates | Java generics |
|---|---|---|
| Syntax | `template <typename T>` before a function or class | `class Box<T>`, `static <T> T f(...)` |
| What the compiler makes | 1 copy of the code per type used | 1 copy for all types; types erased |
| Primitive types | `vector<int>` is fine | `List<int>` does not compile: `List<Integer>` |
| Cost at run time | none | boxing, unboxing, extra objects |
| "T must have <" | checked when you use it, often a long error | said up front: `<T extends Comparable<T>>` |
| `new T()`, `T[]` | allowed | not allowed (the type is erased) |
| Ready-made tools | STL: `vector`, `map`, `set`, `sort` | Collections: `ArrayList`, `HashMap`, `TreeSet` |

**C++:** write `template <typename T>`. The STL itself is templates. In a 50-line template error, read the first `error:` line and your own `required from here` line.

**Java:** `List<int>` is not allowed, write `List<Integer>`. `Integer a = 1000, b = 1000;` makes `a == b` false; use `equals`, `intValue()` or `Integer.compare`. Unboxing a `null`, often from `map.get` of a missing key, throws a NullPointerException. And `ArrayList<Integer>` takes roughly 4 to 5 times the memory of `int[]`.

> **Note:** C++ templates cost compile time and program size instead: 1 more copy of the code per type.
