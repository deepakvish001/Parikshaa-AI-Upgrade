Write the class `Attendance` with three `static` methods over two days of net practice. Each takes two `Set<String>` and returns a new set:

- `both(a, b)`: players in `a` and also in `b`.
- `onlyFirst(a, b)`: players in `a` but not in `b`.
- `onlyOnce(a, b)`: players in exactly one of the two.

**The two sets given to you must not change**; they are read again later. The program calls the methods on Monday and Tuesday, prints each result in dictionary order, then prints the two days again.
