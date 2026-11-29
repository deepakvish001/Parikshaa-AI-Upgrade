Look at "the larger of 2 values" written 3 times:

| For | Code |
|---|---|
| `int` | `int larger(int a, int b) { return a < b ? b : a; }` |
| `double` | `double larger(double a, double b) { return a < b ? b : a; }` |
| `string` | `string larger(string a, string b) { return a < b ? b : a; }` |

Only the type changes. So we make the type a parameter, just like `a` and `b` are parameters for values. `T` is a **placeholder** for a type. You write the code once with `T`, and each use picks a real type: `larger<int>`, `Pair<string, int>`, `Box<String>`.

2 things you get for free:

- **Type safety.** A `vector<int>` or a `List<Integer>` refuses a string at compile time. You find the mistake before the program runs.
- **No casts.** When you take a value out, it already has the right type.

1 rule always holds: **the type must support what the code does with it.** `larger` uses `<`, so `T` must be comparable. In C++ you get a compile error if it is not. In Java you say it up front with a **bound**, `<T extends Comparable<T>>`, and then the code may call `compareTo`.

> **Note:** Very old Java code kept everything as `Object` and cast on the way out. A wrong cast failed only at run time. Generics moved that check to compile time.
