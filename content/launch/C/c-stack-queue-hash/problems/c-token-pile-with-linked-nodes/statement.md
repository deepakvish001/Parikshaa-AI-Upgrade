The mess counter has two piles of meal tokens, pile `1` and pile `2`. Tokens are added and removed only at the top. Each pile is a linked stack:

`typedef struct Node { int token; struct Node *next; } Node;`

`typedef struct { Node *top; int size; } Pile;`

**Write these four functions.** Make a node only with `node_new(token)` and give it back only with `node_free(node)`; both are written for you and count the nodes alive.

- `void pile_push(Pile *p, int token)` puts a new node on top.
- `int pile_pop(Pile *p, int *token)` removes the top node, stores its token in `*token`, gives the node back and returns `1`. If the pile is empty it returns `0`.
- `int pile_move(Pile *from, Pile *to)` takes the top node of `from` and puts **that same node** on top of `to`, without making or freeing a node. It returns `1`, or `0` if `from` is empty.
- `void pile_clear(Pile *p)` gives back every node and leaves the pile empty.

`size` must always be the number of tokens in the pile. `main` is written for you.
