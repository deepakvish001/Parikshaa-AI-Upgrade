Generic class `SmallCache<K, V>` likho, `c` entries ki jagah. Bhari cache mein nayi key **sabse lambe time se use na hui** entry ko bahar karti hai. Entry **use** tabhi ginti hai jab pehli baar likhi jaaye aur padhi jaaye; maujood key ki value badalna use **nahi**.

- `SmallCache(int capacity)`
- `V get(K key)`: value, na ho to `null`. Maujood key padhna use hai.
- `K put(K key, V value)`: value likho. Key ho to sirf value badle. Nayi ho aur cache bhari ho to pehle sabse purani-used hatao. Hati key lautaao, warna `null`.
- `int size()`: entries ki ginti.

Program capacity `c` ki do caches rakhta hai: `SmallCache<Integer, Integer>` (route se platform) aur `SmallCache<String, String>` (driver se bus code).
