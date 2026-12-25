The warden notes which room each roll number lives in. Old records have negative roll numbers, and these are valid too. The register is a hash table with `m` buckets, and each bucket is a linked chain:

`typedef struct Node { int roll; int room; struct Node *next; } Node;`

`typedef struct { Node **bucket; int m; int size; } Register;`

**Write the register.** Make nodes only with `node_new(roll, room)` and give them back only with `node_free(node)`.

- `int reg_hash(int roll, int m)` returns the remainder of `roll` by `m`, always from `0` to `m - 1`. So for `m = 5`, roll `-7` goes to bucket `3`.
- `void reg_init(Register *r, int m)` makes `m` empty chains.
- `int reg_put(Register *r, int roll, int room)`: if `roll` is there, change its room and return `0`. Otherwise add a node at the **front** of its chain and return `1`.
- `int reg_get(const Register *r, int roll, int *room)` stores the room and returns `1`, or returns `0` if the roll is absent.
- `int reg_remove(Register *r, int roll)` removes the node and returns `1`, or returns `0`.
- `void reg_free(Register *r)` gives back every node and the bucket array.

`size` is the number of rolls stored. `main` is written for you; it also walks your chains to print them.
