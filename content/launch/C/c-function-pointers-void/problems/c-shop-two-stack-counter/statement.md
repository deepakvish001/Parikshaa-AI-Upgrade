Write one stack that holds items of any size. It is used for two piles: price slips (`int`) and boxes, each `struct Box { char name[52]; int weight; }`.

`struct Stack { unsigned char *data; size_t size, len, cap; }` holds items of `size` bytes each. **Write these five functions.**
- `void stackInit(struct Stack *s, size_t size)`: an empty stack.
- `void stackPush(struct Stack *s, const void *item)`: puts a copy of the item on top. There is no limit on the number of items. `item` may point into the stack's own memory, for example at its top.
- `int stackPop(struct Stack *s, void *out)`: copies the top to `out`, removes it and returns 1; returns 0 if the stack is empty.
- `const void *stackPeek(const struct Stack *s)`: the address of the top item, or `NULL`.
- `void stackFree(struct Stack *s)`: gives the memory back.

`main` runs the commands.
