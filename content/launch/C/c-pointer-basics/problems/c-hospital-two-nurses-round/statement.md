**Write two functions that change where two pointers point.** A ward has `n` beds in a row, each with a count of doses. Nurses `A` and `B` each hold a pointer to the count of the bed where they stand. At the start `A` is at bed 1 and `B` is at bed `n`.

- `void next_bed(int **at, int *beds, int n)` moves the pointer `*at` to the next bed. After bed `n` comes bed 1.
- `void trade_places(int **a, int **b)` makes each nurse point where the other one pointed. The dose counts must not change.

The `main` written for you reads the commands, gives the doses and prints where the nurses are.
