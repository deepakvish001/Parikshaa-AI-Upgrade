**Write a class `TokenDesk`, one desk of a temple that gives out darshan tokens, so that no token number is ever given twice, though desks lose power and share one store.**

Tokens are numbered 1 to `limit`. The store keeps one number that survives every power cut: the highest token **reserved** so far, 0 at the start. It has two calls:

- `store.read()` returns that number.
- `store.swap(old, new)` saves `new` and returns `True` if the number is still `old`. Otherwise it changes nothing and returns `False`.

The program makes a `TokenDesk(store, size, limit)` for each desk. `next()` returns the desk's next token:

1. While the desk has reserved tokens in hand, give the smallest, without calling the store.
2. Otherwise read the store. If all `limit` tokens are reserved, return `None`.
3. Else reserve the next `size` tokens after the number you read, or as many as are left if there are fewer. The reservation counts only if `swap` returns `True`. On `False` another desk was faster: go back to step 2.

Reserve only when a visitor needs a token and the desk has none, never earlier.

When a desk loses power, its object is gone and the program makes a new one. Tokens it still had in hand are lost: such **gaps are allowed**. The power can also go during `swap`, just before or just after the number is saved: then `swap` raises an error. Do not catch it.

The program stops a `next()` that makes more than 50 store calls, `read` and `swap` together.

**In Java, C++ and JavaScript.**

- For `None`, `next()` returns `null` in Java (its type is `Integer`) and in JavaScript, and `nullopt` in C++ (its type is `optional<int>`).
- `store.read()` returns an `int` in Java and C++, and `store.swap` returns `true` or `false`.
- C++: all desks share one store, so keep it as a reference, `Store&`, not as a copy.
- C++: keep `Store& store` as a reference, as the constructor gets it. A copy would be another object.
