**Write the class `SafeReader`**, with which nobody can forget to close a file or read in the wrong order.

`LogFile` in the starter works only if its caller calls `open`, `nextLine` and `close` in this order. Callers forget the `close`, and one object cannot read two files at once.

`Store` is given and writes down every call:

- `open(name)` returns a handle, a number above `0`, or `0` when there is no such file. Then nothing is open and nothing may be closed.
- `next(handle)` returns the next line of that open file, and `None` (Java and JavaScript `null`) after the last. In C++ `next(handle, line)` fills `line` and returns `false` after the last.
- `close(handle)` closes it. The same file may be open twice, with two handles.

Write `SafeReader(store)`:

- `each(name, task)` hands the lines to `task` one by one, each as soon as it is read. `task` returns `true` to go on, `false` when it has had enough; then no further line is read. `each` returns `true`, or `false` when there is no such file.
- `count(name)` returns the number of lines, `-1` when there is no such file.
- `first(name, n)` returns the list of the first `n` lines, fewer if the file is shorter, empty if there is none. It reads no line after the `n`-th.

Whatever happens, every opened file is closed **exactly once**, before the method ends. That also holds when `task` throws an error: `each` closes the file and lets the error pass to its caller. A `task` may itself use the same `SafeReader`.

In Python and JavaScript `task` is a function, in C++ a `function<bool(const string&)>`, in Java a `LineTask`.
