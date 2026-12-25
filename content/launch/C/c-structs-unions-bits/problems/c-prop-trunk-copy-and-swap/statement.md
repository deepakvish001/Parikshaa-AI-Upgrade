A film unit keeps `n` prop trunks. Each trunk is a `Kit`: a `label` (a pointer to the trunk's own buffer of 21 chars) and an array `w` of 4 prop weights.

```c
typedef struct {
    char *label;
    int w[4];
} Kit;
```

**Write two functions.**

- `void copyKit(Kit *dst, const Kit *src)` makes the trunk `dst` hold the same name and the same weights as `src`. After that the two trunks must stay **independent**: renaming or reweighing one never changes the other. `dst` and `src` may be the same trunk.
- `void swapKits(Kit *a, Kit *b)` makes the two trunks exchange their name and weights.

The program around them reads the trunks and the commands, renames by writing into `label`, and prints.
