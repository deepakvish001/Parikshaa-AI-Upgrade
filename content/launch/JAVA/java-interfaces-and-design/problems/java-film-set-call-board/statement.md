On a film set the director's calls reach the crew through a call board. Every member gets the next number (1, 2, 3, ...) on joining and stands at the **end** of the line. A `call` goes down the line in that order.

| kind | what the member does |
|---|---|
| `loyal` | hears every call |
| `nap` | hears a call, sleeps through the next one, hears the one after it, and so on |
| `temp k` | leaves right after hearing its `k`-th call |
| `relay k` | like `temp k`, but as it leaves, a new `relay k` joins with the next free number |

A member who joins **during** a call does not hear that call.

**Write the class `Board`** with:

- `int join(String kind, int k)`: adds a member and returns its number (`k` is 0 for `loyal` and `nap`);
- `boolean leave(int id)`: removes that member; `false` if it is not on the board;
- `void call(IntConsumer heard)`: runs `heard.accept(number)` for every member who hears this call, in line order.

The program around the class is written for you.
