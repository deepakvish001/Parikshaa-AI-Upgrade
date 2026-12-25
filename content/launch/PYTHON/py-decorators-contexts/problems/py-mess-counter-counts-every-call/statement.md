The hostel mess has two counters: one gives plates and one gives curry. The warden wants to know how often each counter was used.

**Write the decorator `count_calls`.** `count_calls(fn)` returns a new function that does what `fn` does: same arguments, same return value, same exception. The new function has an attribute `calls`: the number of times it has been called so far. It is `0` before the first call. A call that ends with an exception is counted too.

The program puts `@count_calls` on two functions, `plate(roll)` and `curry(roll, spoons)`, and uses both. Each function has its own count. `curry` raises `ValueError` when `spoons` is `0`, and the program prints `no curry` for that request.
