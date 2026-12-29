Write the class `Board`, which sends a director's calls down a line of members. Each member gets the next number (1, 2, 3, ...) on joining and stands at the **end** of the line.

| kind | what the member does |
|---|---|
| `loyal` | hears every call |
| `nap` | hears a call, sleeps through the next, hears the one after, and so on |
| `temp k` | leaves right after hearing its `k`-th call |
| `relay k` | like `temp k`, but as it leaves, a new `relay k` joins with the next free number |

A member who joins **during** a call does not hear that call.

- `int join(String kind, int k)`: add a member and return its number (`k` is 0 for `loyal` and `nap`).
- `boolean leave(int id)`: remove that member; `false` if not on the board.
- `void call(IntConsumer heard)`: run `heard.accept(number)` for every member who hears this call, in line order.
