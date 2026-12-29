Write the generic class `SmallCache<K, V>` with room for `c` entries. A new key on a full cache pushes out the one **not used for the longest time**. An entry is **used** only when first written and when read; changing the value of an existing key is **not** a use.

- `SmallCache(int capacity)`
- `V get(K key)`: the value, or `null` if absent. Reading a present key is a use.
- `K put(K key, V value)`: write the value. If the key is there, only its value changes. If new and full, remove the oldest-used entry first. Return the removed key, or `null`.
- `int size()`: number of entries.

The program keeps two caches of capacity `c`: `SmallCache<Integer, Integer>` (route to platform) and `SmallCache<String, String>` (driver to bus code).
