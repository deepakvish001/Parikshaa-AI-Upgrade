**Write the class `Cache` and three eviction rules: `OldestFirst`, `LeastRecent` and `LeastUsed`.** The cache keeps the values; a rule only decides which key must leave next.

The interface `EvictionRule` is given:

- `added(key)`: a key that was not in the cache has come in.
- `used(key)`: a key in the cache was read or got a new value.
- `removed(key)`: a key has left the cache, for whatever reason.
- `choose()` returns the key that must leave next and changes nothing. It is called only when the cache holds a key.

The three rules choose:

- `OldestFirst()`: the key that came in first.
- `LeastRecent()`: the key whose last `added` or `used` is the longest ago.
- `LeastUsed()`: the key with the fewest uses. Coming in counts as one use, each `used` as one more. Among equals, the one `LeastRecent` would choose. A key that left and comes in again starts from one.

`Cache(capacity, rule)` starts empty and holds at most `capacity` keys.

- `get(key)` returns the value, or an empty text when the key is not there. Only a found key counts as used.
- `put(key, value)`: a key that is there gets the new value and counts as used. For a new key in a full cache, **first** the chosen key leaves, then the new one comes in. Returns the key that left, or an empty text.
- `remove(key)` returns whether the key was there.
- `keys()` returns the keys in the order in which they came in. A new value does not move a key. The caller may change the list.
- `resize(capacity)` sets a new capacity. While there are too many keys, the chosen one leaves. Returns the keys that left, in that order.
- `setRule(rule)` replaces the rule while the cache is working. The new, fresh rule is told `added` for each key in the cache, in the order of `keys()`. The old one is not called any more. Nobody leaves.

The program's own rule writes down every call. So call a rule exactly when it is said here, and `choose()` once for each key that must leave.

In Python the method is `set_rule`.
