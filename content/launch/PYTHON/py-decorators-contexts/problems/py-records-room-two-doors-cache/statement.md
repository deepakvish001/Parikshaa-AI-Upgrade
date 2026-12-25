A hospital records room opens patient files. Only some roles may read them, and recently opened files are kept on the desk.

**Write two decorators for functions whose first argument is the role.**

`allow(*roles)`: a call with a role not in `roles` raises `PermissionError` and does not call the function.

`keep(size)`: remembers results of recent calls.

- The key is the arguments **after** the role. The role is not part of the key.
- A key found: a hit. Return the stored result without calling the function; this key is now the most recently used.
- Not found: a miss. Call the function. If it returns, store the result; if it raises, store nothing.
- At most `size` keys stay; the least recently used one is dropped. With `size` 0 nothing stays.
- `f.cache_info()` returns `(hits, misses, keys)`, where `keys` lists the patient names, least recently used first.

Both decorators keep the function's name, and `cache_info` must still work when `allow` is above `keep`.

The program is written. It builds two doors from one function: `front` is `@allow` above `@keep`, `back` is `@keep` above `@allow`. Each door has its own cache.
