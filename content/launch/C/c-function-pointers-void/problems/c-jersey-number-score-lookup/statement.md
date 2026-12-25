A cricket academy keeps `struct Player { int id; int runs; };` for every player, in an array sorted by `id` from small to large. An id can be any `int`, negative too.

**Write `const struct Player *findPlayer(const struct Player *team, int n, int id)`.** It returns a pointer to the player with that `id`, or `NULL` when there is none. Use `bsearch` with your own comparator: its first argument is the address of the wanted `id` (an `int`), its second the address of a `Player`.

The program around it sorts the players, asks your function `q` times and prints the runs and the player's place in the sorted array.
