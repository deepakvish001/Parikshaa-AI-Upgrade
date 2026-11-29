Worked examples 1 and 2 sit in the sections on C++ templates and on the `==` trap. Here is the 3rd.

**Worked example 3: your own generic stack.** `MyStack<T>` keeps its items in a `vector<T>` (C++) or an `ArrayList<T>` (Java). `push` adds at the end, and `pop` removes and returns the last item, so items come out in reverse order. The same class runs 2 times:

- `MyStack<int>` / `MyStack<Integer>`: push 1, 4, 9, 16, 25, and pop them as 25 16 9 4 1;
- `MyStack<string>` / `MyStack<String>`: push the words of "one code many types", and pop them as "types many code one".

What happens under the hood differs:

| | C++ | Java |
|---|---|---|
| `MyStack` for 2 types | 2 classes, made at compile time | 1 class, its items erased to `Object` |
| `push(i * i)` | stores a plain `int` | boxes the `int` into an `Integer` |
| Mixing types | `nums.push("x")` does not compile | `nums.push("x")` does not compile |

Both languages catch the wrong type at compile time. Only Java pays for boxing on each `push`.

> **Note:** The real tools are `stack<T>` in C++ and `ArrayDeque<T>` in Java. Write your own only to learn, or when you need something they do not offer.
