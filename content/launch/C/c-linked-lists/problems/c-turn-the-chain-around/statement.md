On a film set the reels lie in a chain. Every reel is a node with a `code`, a `tag` (its place at the start, from `1`) and a pointer `next`. The editor cuts the chain, from the front, into bundles of `k` reels. The last bundle may be shorter.

**Write `struct node *turn_blocks(struct node *head, int k)`.** It reverses the order inside bundle 1, 3, 5, and so on. Bundles 2, 4, 6, and so on keep their order. A short last bundle follows the same rule by its number. Return the new first node.

```c
struct node { int code; int tag; struct node *next; };
```

Change only the `next` pointers. The program checks that every `tag` is still on its own node with its own `code`; if not, it prints `broken`.
