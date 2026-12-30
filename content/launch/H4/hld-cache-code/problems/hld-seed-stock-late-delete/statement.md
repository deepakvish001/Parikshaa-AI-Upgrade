**Write a class `StockServer`, one app server of a seed shop, that reads stock through two caches and never goes back to an older number than it has already seen.**

Every change of a seed's stock gets the next version, 1, 2, 3, …, in the database. A message with it goes to each server. Messages and database answers can be late and in any order.

The program makes several `StockServer(shared, life)`. Each has its own **local** cache, which you write; all use one `shared` cache: `get(seed)` returns `(packets, version)` or `None`, `put(seed, packets, version)` replaces what is there, `delete(seed)` removes it. `now` never goes back.

**Seen and old.** For each seed, a server remembers the highest version it has seen in a message, in a database answer or in the shared cache. A copy with a lower version is **old** for this server: it must not be returned or stored.

- `read(now, seed)` returns `(packets, version)`:
  1. the local copy, stored at `t`, if `now < t + life` and it is not old; do not look at the shared cache then;
  2. else the shared copy, if there is one and it is not old. Store it in the local cache too, from `now`;
  3. else `None`, and an old shared copy stays where it is. The program then asks the database.
- `answer(now, seed, packets, version)` brings the database's answer. Look at the shared copy first; its version counts as seen. If the answer is old, change nothing in the caches. Otherwise store it in both caches, locally from `now`.
- `message(now, seed, version)`: this version counts as seen. Look at the shared copy too, and delete it if it is old.

**In Java, C++ and JavaScript.**

- A pair `(packets, version)` is a `Copy` in Java and C++ (`new Copy(packets, version)`, `Copy{packets, version}`) and an object `{ packets, version }` in JavaScript.
- For `None`, `read` and `shared.get` return `null` in Java and JavaScript, and `nullopt` in C++ (type `optional<Copy>`).
- C++: `delete` is a word of the language, so `shared.delete(seed)` is `shared.remove(seed)`.
- C++: keep `Shared& shared` as a reference, as the constructor gets it. A copy would be another object.
