A train is a linked list of coaches, from the engine backwards:

`struct Coach { int number; int people; struct Coach *next; };`

The food counter opens in a **middle coach**. A train with an odd number of coaches has one middle coach. With an even number there are two middle coaches: take the one with **more people**, and if both have the same, take the one nearer the engine.

**Write two functions.**

- `int count_coaches(const struct Coach *head)` returns the number of coaches.
- `const struct Coach *pantry_coach(const struct Coach *head)` returns a pointer to the chosen node of the list, or `NULL` for a train with no coaches.

The program around them builds several trains, calls both functions, and finds the place of your node in the train by walking from the front.
