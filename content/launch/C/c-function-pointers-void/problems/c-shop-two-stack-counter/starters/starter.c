#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct Box {
    char name[52];
    int weight;
};

struct Stack {
    unsigned char *data;
    size_t size, len, cap;
};

void stackInit(struct Stack *s, size_t size) {
    // your code here
    s->data = NULL;
    s->size = size;
    s->len = 0;
    s->cap = 0;
}
void stackPush(struct Stack *s, const void *item) {
    // your code here
}
int stackPop(struct Stack *s, void *out) {
    // your code here
    return 0;
}
const void *stackPeek(const struct Stack *s) {
    // your code here
    return NULL;
}
void stackFree(struct Stack *s) {
    // your code here
}

int main(void) {
    struct Stack prices, boxes;
    stackInit(&prices, sizeof(int));
    stackInit(&boxes, sizeof(struct Box));
    int q, x;
    struct Box box;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        char c;
        scanf(" %c", &c);
        if (c == 'p') {
            scanf("%d", &x);
            stackPush(&prices, &x);
            printf("%zu\n", prices.len);
        } else if (c == 'b') {
            memset(&box, 0, sizeof box);
            scanf("%51s %d", box.name, &box.weight);
            stackPush(&boxes, &box);
            printf("%zu\n", boxes.len);
        } else if (c == 'P') {
            if (stackPop(&prices, &x)) printf("%d\n", x);
            else printf("empty\n");
        } else if (c == 'B') {
            if (stackPop(&boxes, &box)) printf("%s %d\n", box.name, box.weight);
            else printf("empty\n");
        } else if (c == 'D' || c == 'E') {
            struct Stack *s = c == 'D' ? &prices : &boxes;
            const void *top = stackPeek(s);
            if (top) stackPush(s, top);
            printf("%zu\n", s->len);
        } else {
            const int *a = stackPeek(&prices);
            const struct Box *b = stackPeek(&boxes);
            if (a) printf("%d ", *a);
            else printf("empty ");
            if (b) printf("%s %d\n", b->name, b->weight);
            else printf("empty\n");
        }
    }
    while (stackPop(&prices, &x)) printf("%d\n", x);
    while (stackPop(&boxes, &box)) printf("%s %d\n", box.name, box.weight);
    stackFree(&prices);
    stackFree(&boxes);
    return 0;
}
