**"`==` compares 2 `Integer` values."** It compares 2 objects. It looks right below 128 because of the cache, and breaks at 1000. Use `equals` or `Integer.compare`, or keep `int`.

**"`int c = map.get(key);` gives 0 for a missing key."** `get` returns `null`, and unboxing it throws a NullPointerException. Use `getOrDefault(key, 0)`.

**"`List<int>` is just a shorter `List<Integer>`."** It does not compile. Generics take only object types.

**"`list.remove(3)` removes the value 3."** On a `List<Integer>` it removes the item at index 3. Write `list.remove(Integer.valueOf(3))`.

**"Boxing is free."** It is roughly 20 bytes per value instead of 4, plus work for every `add`, `get` and `sum += x`. For 10^6 values and more, prefer `int[]`.

**"A template error means my template is wrong."** Often the template is fine and your type lacks something it needs, like `operator<`. The `error:` line says what is missing.

**"`largerOf(3, 2.5)` picks `double`."** Deduction fails, because `T` cannot be both `int` and `double`. Write `largerOf<double>(3, 2.5)`.

**"Java generics work like C++ templates."** Java keeps 1 copy and erases the types, so `new T()` and `new T[n]` are not allowed, and the run-time class of every `ArrayList` is the same.
