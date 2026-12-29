Kisi bhi size ke items wala ek stack likho. Wo do dheron ke liye use hota hai: price slips (`int`) aur boxes, har box `struct Box { char name[52]; int weight; }`.

`struct Stack { unsigned char *data; size_t size, len, cap; }` `size` bytes wale items rakhta hai. **Ye paanch functions likho.**
- `void stackInit(struct Stack *s, size_t size)`: khaali stack.
- `void stackPush(struct Stack *s, const void *item)`: item ki copy upar rakhta hai. Items ki ginti par koi limit nahi. `item` stack ki apni memory ke andar bhi point kar sakta hai, jaise uske top par.
- `int stackPop(struct Stack *s, void *out)`: top ko `out` mein copy karta hai, hata deta hai aur 1 lautata hai; stack khaali ho to 0.
- `const void *stackPeek(const struct Stack *s)`: top item ka address, ya `NULL`.
- `void stackFree(struct Stack *s)`: memory wapas karta hai.

`main` commands chalata hai.
