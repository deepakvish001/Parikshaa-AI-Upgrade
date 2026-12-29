**Write two functions** for a train kept as a linked list of coaches, from the engine backwards:

`struct Coach { int number; int people; struct Coach *next; };`

- `int count_coaches(const struct Coach *head)` returns the number of coaches.
- `const struct Coach *pantry_coach(const struct Coach *head)` returns a pointer to the **middle** node of the list, or `NULL` for a train with no coaches.

A train with an odd number of coaches has one middle coach. With an even number there are two: take the one with **more people**, and if both have the same, take the one nearer the engine.

The program around them builds several trains, calls both functions, and finds the place of your node by walking from the front.
