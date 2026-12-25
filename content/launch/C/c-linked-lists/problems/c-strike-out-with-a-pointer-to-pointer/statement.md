A post office keeps a chain of parcels. Every parcel is a node with a `pin` code, a `tag` (its place at the start, from `1`) and a pointer `next`. Again and again a route is closed, and all parcels for that pin must leave the chain.

**Write `int strike(struct node **head, int pin)`.** It removes **every** node whose `pin` equals `pin`, frees each removed node with `free`, and returns how many it removed. `head` is the address of the chain's first pointer, so the first node can be removed too.

```c
struct node { int pin; int tag; struct node *next; };
```

The other nodes stay in their order, and the program prints `broken` if one of them is moved to another node or changed. The program also counts your calls to `free`; a wrong count is `broken` too.
