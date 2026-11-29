A running program keeps its data in a few areas of the same RAM. 2 of them matter most.

**The stack** holds the data of the functions that are running right now: their parameters, their local variables, and the place to return to. It is small (on most judges 1 MB to 8 MB), very fast, and fully automatic. Space is taken when a function starts and given back the moment it returns. You never free it yourself.

**The heap** holds data you ask for at run time: the elements of a `vector`, anything made with `new`, and in Java every array and every object. It can grow up to the memory limit. It lives until it is freed: in C++ by `delete` or by the `vector` itself when it goes away, in Java by the garbage collector.

| What you write | C++ | Java |
|---|---|---|
| A local `int x` or `long s` | stack | stack |
| Function parameters and the return address | stack | stack |
| A local array `int a[100]` | stack (the whole array) | not possible: arrays are made with `new` |
| `vector<int> v(n)` / `new int[n]` | a small header on the stack, the elements on the heap | the reference on the stack, the array on the heap |
| An object made with `new` | heap | heap |
| A global array `int a[N]` (C++) / a `static` array (Java) | a fixed data area, not the stack | the reference is a static field, the array is on the heap |

> **Note:** "Stack" here is the call stack of your program, not the `stack` container from the library. They are related in spirit (both are last in, first out), but they are different things.
