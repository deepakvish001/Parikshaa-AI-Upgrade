**Write three functions** for a doubly linked list of film shots that remembers its first and last node.

```c
struct node { int id; struct node *prev; struct node *next; };
struct list { struct node *head; struct node *tail; };
```

In each, `at == NULL` means "at the front".
- `void insert_after(struct list *l, struct node *at, struct node *x)`: put the node `x`, which is not in the list, just after `at`.
- `void take_out(struct list *l, struct node *x)`: remove `x` from the list. Do not free it.
- `void move_after(struct list *l, struct node *x, struct node *at)`: move `x`, which is in the list, to just after `at`. If `at == x`, nothing changes.

The first node has `prev == NULL`, the last has `next == NULL`, and an empty list has `head` and `tail` both `NULL`. The program makes and frees the nodes. At the end it reads the list from the front and from the back.
