A mess has `n` counters. Every counter has its own billing function. Impatient students press the bill button many times, but each counter must bill only once.

**Write the function `once(fn)`.** It returns a new function.

- The first call runs `fn` with all the arguments it got and returns the result of `fn`.
- Every later call does not run `fn`. It returns the same result as the first call, whatever its arguments are.

Each wrapped function is separate from the others. The result of `fn` can be any number, also `0`.

The program around your function is written for you. Counter `i` has a fixed charge `c`, and its function returns `plates * price - c`. The program also counts how many times the billing functions really ran.
