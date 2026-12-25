A post office has two chains of letters: the morning chain and the express chain. Each letter is a node with a `round` number, a `tag` and a pointer `next`. In each chain the rounds never go down from front to back.

**Write `struct node *join_chains(struct node *morning, struct node *express)`.** It joins them into one chain sorted by `round` and returns its first node. When a morning letter and an express letter have the same round, **the express letter comes first**. Letters of the same chain keep their order.

```c
struct node { int round; int tag; struct node *next; };
```

Do not make new nodes: change only the `next` pointers. Either chain may be empty (`NULL`). The program prints `broken` if a letter is lost, copied or changed.
