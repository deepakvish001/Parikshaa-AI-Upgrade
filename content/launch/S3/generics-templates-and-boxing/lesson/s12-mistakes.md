**"`==` compares 2 `Integer` values."** It compares 2 objects. It looks right below 128 because of the cache, and breaks at 1000. Use `equals` or `Integer.compare`, or keep `int`.

**"`int c = map.get(key);` gives 0 for a missing key."** `get` returns `null`, and unboxing it throws a NullPointerException. Use `getOrDefault(key, 0)`.

**"`list.remove(3)` removes the value 3."** On a `List<Integer>` it removes the item at index 3. Write `list.remove(Integer.valueOf(3))`.

**"A template error means my template is wrong."** Often the template is fine and your type lacks something it needs, like `operator<`. The `error:` line says what is missing.

**"`largerOf(3, 2.5)` picks `double`."** Deduction fails, because `T` cannot be both `int` and `double`. Write `largerOf<double>(3, 2.5)`.
