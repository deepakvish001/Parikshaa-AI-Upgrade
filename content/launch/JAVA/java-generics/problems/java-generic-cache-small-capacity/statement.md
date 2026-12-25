The clerk at a bus depot enquiry desk has a small notepad with room for `c` entries. An entry has a key and a value. A new key on a full notepad pushes one old entry out: the one **not used for the longest time**.

An entry is **used** only when it is first written and when it is read. Changing the value of a key that is already there is **not** a use.

**Write the generic class `SmallCache<K, V>`:**

- `SmallCache(int capacity)`
- `V get(K key)` returns the value, or `null` if the key is not there. Reading a key that is there is a use.
- `K put(K key, V value)` writes the value. If the key is there, only its value changes. If it is new and the notepad is full, remove the oldest-used entry first. Return the removed key, or `null` if nothing was removed.
- `int size()` returns the number of entries.

The program keeps two separate caches at once, each with capacity `c`: route number to platform (`SmallCache<Integer, Integer>`), and driver name to bus code (`SmallCache<String, String>`).
