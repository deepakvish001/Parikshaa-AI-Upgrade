**Write `struct node *turn_blocks(struct node *head, int k)`.** Cut the linked list, from the front, into groups of `k` nodes; the last group may be shorter. Reverse the order inside groups 1, 3, 5, and so on. Groups 2, 4, 6, and so on keep their order. A short last group follows the same rule by its number. Return the new first node.

```c
struct node { int code; int tag; struct node *next; };
```

`tag` is a node's place at the start, from `1`. Change only the `next` pointers. The program checks that every `tag` is still on its own node with its own `code`; if not, it prints `broken`.
