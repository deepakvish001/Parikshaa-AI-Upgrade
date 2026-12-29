**Write two functions** for bus routes kept as linked lists of stops:

`struct Stop { int code; struct Stop *next; };`

- `struct Stop *add_stop(struct Stop *head, int code)` makes one new node with `malloc`, puts it at the **end** of the chain that starts at `head`, and returns the first node of the chain. An empty chain has `head == NULL`.
- `int count_stops(const struct Stop *head)` returns how many nodes the chain has.

Each stop code belongs to route `1` or route `2`, and a route can be any length. The program around your functions is written for you. It calls `add_stop` for every code, then walks each chain through `next` and prints it.
