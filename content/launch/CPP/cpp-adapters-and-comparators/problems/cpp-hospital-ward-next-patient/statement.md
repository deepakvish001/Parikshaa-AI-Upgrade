**Write the class `Ward`**, which calls patients by how serious they are:

**Write the class `Ward`** with:
- `void admit(int id, int level)`: the patient joins. Ignore it if `id` is already waiting.
- `void change(int id, int level)`: set a new level. Ignore it if `id` is not waiting.
- `void leave(int id)`: the patient goes home. Ignore it if `id` is not waiting.
- `int next()`: remove and return the patient to see, or `-1` if nobody waits.
- `int waiting()`: how many are waiting.

`next` picks the **highest level**. Among equal levels it picks the one whose level was set **longest ago**. Both `admit` and an accepted `change` set the level, even a change to the same number. A patient who left or was seen may be admitted again.

The program that reads and prints is written for you.
