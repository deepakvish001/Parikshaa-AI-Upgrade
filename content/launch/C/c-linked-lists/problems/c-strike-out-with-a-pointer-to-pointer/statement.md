**Write `int strike(struct node **head, int pin)`.** It removes **every** node of a parcel chain whose `pin` equals `pin`, frees each removed node with `free`, and returns how many it removed.

```c
struct node { int pin; int tag; struct node *next; };
```

`head` is the address of the chain's first pointer, so the first node can be removed too. `tag` is a parcel's place at the start, from `1`.

The other nodes stay in their order, and the program prints `broken` if one of them is moved to another node or changed. The program also counts your calls to `free`; a wrong count is `broken` too.
