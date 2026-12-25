Before Diwali a sweet shop takes orders by phone. An order needs `k` numbers, but callers give them in pieces: none, one or several at a time.

**Write the function `curry(fn)`.** Let `k = fn.length`, the number of parameters of `fn`. `curry(fn)` returns a function that collects arguments over several calls:

- A call may pass any number of arguments, also none.
- While fewer than `k` arguments have been collected, the call returns a new function that waits for the rest.
- As soon as `k` or more are collected, the call runs `fn` with all of them, in the order they were given, and returns its result.

A waiting function **may be used many times**. Using it must not change it.

The program keeps the waiting functions in a list. The curried function is number `0`, and every new waiting function gets the next number.
