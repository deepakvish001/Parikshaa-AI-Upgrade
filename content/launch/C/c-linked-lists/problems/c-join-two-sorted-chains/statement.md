**Write `struct node *join_chains(struct node *morning, struct node *express)`.** It joins two linked lists of letters, each already sorted by `round`, into one sorted list and returns its first node.

When a morning letter and an express letter have the same round, **the express letter comes first**. Letters of the same list keep their order.

```c
struct node { int round; int tag; struct node *next; };
```

Do not make new nodes: change only the `next` pointers. Either list may be empty (`NULL`). The program prints `broken` if a letter is lost, copied or changed.
