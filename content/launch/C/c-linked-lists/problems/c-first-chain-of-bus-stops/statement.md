A depot is writing down two bus routes. Stop codes arrive one at a time, and each belongs to route `1` or route `2`. Nobody knows in advance how long a route will be, so each route is kept as a chain of `struct Stop` blocks:

`struct Stop { int code; struct Stop *next; };`

**Write two functions.**

- `struct Stop *add_stop(struct Stop *head, int code)` makes one new node with `malloc`, puts it at the **end** of the chain that starts at `head`, and returns the first node of the chain. An empty chain has `head == NULL`.
- `int count_stops(const struct Stop *head)` returns how many nodes the chain has.

The program around them is written for you. It calls `add_stop` for every code, then walks each chain through `next` and prints it.
