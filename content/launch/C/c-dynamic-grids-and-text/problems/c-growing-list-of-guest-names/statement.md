The library festival keeps a list of guests in the order they were added. Nobody knows how many will come, so the list must grow as needed.

The list is this struct: `names` is an array of strings, `count` is how many names it holds, `cap` is how many it has room for.

```c
typedef struct { char **names; int count; int cap; } GuestList;
```

**Write these three functions.**

- `void addGuest(GuestList *list, const char *name)` puts `name` at the end of the list. The list starts as `{NULL, 0, 0}`.
- `int removeGuest(GuestList *list, const char *name)` removes the **first** guest with exactly this name and returns `1`. The others keep their order. If there is no such guest it returns `0`.
- `void freeGuests(GuestList *list)` frees everything the list holds.

The program around them is written for you. It reads every name into **one buffer** and overwrites that buffer after each command. The same name may be on the list more than once.
