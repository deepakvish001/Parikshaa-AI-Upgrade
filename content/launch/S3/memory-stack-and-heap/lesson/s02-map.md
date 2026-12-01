A running program keeps its data in a few areas of the same RAM. 2 of them matter most.

**The stack** holds the data of the functions running right now: parameters, local variables, and where to return. It is small (on most judges 1 MB to 8 MB), fast and automatic: space is taken when a function starts and given back when it returns.

**The heap** holds data you ask for at run time: `vector` elements, anything made with `new`, and in Java every array and object. It can grow up to the memory limit and lives until it is freed: by `delete` or the `vector` itself in C++, by the garbage collector in Java.

| What you write | C++ | Java |
|---|---|---|
| A local `int x` or `long s`, parameters | stack | stack |
| A local array `int a[100]` | stack (the whole array) | not possible: arrays need `new` |
| `vector<int> v(n)` / `new int[n]` | small header on the stack, elements on the heap | reference on the stack, array on the heap |
| An object made with `new` | heap | heap |
| A global array (C++) / a `static` array (Java) | a fixed data area, not the stack | heap |

> **Note:** This "stack" is your program's call stack, not the library's `stack` container.
