Java puts the type parameter after the name: `class Box<T>`, `class Pair<A, B>`. A generic method puts it before the return type: `static <T> T first(List<T> a)`. When you create an object, the **diamond** `<>` lets Java fill the types in: `List<Integer> a = new ArrayList<>();`.

A **bound** says what `T` can do. `<T extends Comparable<T>>` means "any `T` that can compare itself", and only then may the code call `a.compareTo(b)`. `Integer`, `Long`, `String` and your own `Comparable` classes all qualify.

**Type erasure, in plain words.** The compiler uses the types to check your code, then **erases** them. At run time there is just 1 `ArrayList` class, and it holds references to `Object`. The compiler adds the casts for you where values come out. So `new ArrayList<Integer>().getClass() == new ArrayList<String>().getClass()` is `true`.

What erasure means for you:

| Because of erasure | So |
|---|---|
| 1 copy of the code serves all types | no code growth, unlike C++ |
| the type is gone at run time | no `new T()`, no `new T[n]`, no `x instanceof List<Integer>` |
| the list holds `Object` references | the type must be a class, not a primitive |

The last row is why **`List<int>` does not compile**. `int` is a primitive: a plain 4-byte value, not an object, so it cannot sit where an `Object` reference goes. You write `List<Integer>`, and Java wraps each `int` in an `Integer` object. That wrapping is the subject of the next 3 sections.

> **Note:** For a fixed number of `int` values, Java still has the plain `int[]`, which is not generic and stores real `int` values.
