**Write the class `ServiceRegistry`**: it hands out services by name and makes each one only when somebody first asks for it.

Given are the class `Service` and the interface `Maker`. `make(key)` builds a new service; it is slow, and it may throw an `IllegalStateException`.

- `ServiceRegistry(Maker maker)`: starts empty. Nothing is made yet.
- `Service get(String key)`: returns the service of this key. If there is none, the maker makes it, the registry keeps it, and every later `get` returns the same object.
- `boolean forget(String key)`: drops the kept service, so that the next `get` makes a new one. Returns `false` when no service of this key is kept.
- `int size()`: how many services are kept now.

What must hold:

- When many threads ask for the same new key together, the maker is called **once** and all of them get the **same** object. They wait until it is ready.
- Two **different** keys are always made at the same time if two threads ask for them: neither waits for the other. The program checks this with many pairs of names.
- When the maker throws, `get` lets the same exception through to its caller. Nothing is kept, and the next `get` of that key calls the maker again.

The program does not forget a key while it is being made. A key whose maker throws is asked by one thread only.
