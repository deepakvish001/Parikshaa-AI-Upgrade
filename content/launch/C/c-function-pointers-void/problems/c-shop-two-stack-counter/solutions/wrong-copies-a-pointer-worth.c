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
    s->data = NULL;
    s->size = size;
    s->len = 0;
    s->cap = 0;
}

void stackPush(struct Stack *s, const void *item) {
    if (s->len == s->cap) {
        size_t cap = s->cap ? s->cap * 2 : 4;
        unsigned char *bigger = malloc(cap * s->size);
        if (!bigger) exit(1);
        if (s->len) memcpy(bigger, s->data, s->len * s->size);
        memcpy(bigger + s->len * s->size, item, s->size);
        free(s->data);
        s->data = bigger;
        s->cap = cap;
    } else {
        memcpy(s->data + s->len * s->size, item, s->size);
    }
    if (s->size > sizeof(void *))
        memset(s->data + s->len * s->size + sizeof(void *), 0, s->size - sizeof(void *));
    s->len++;
}

int stackPop(struct Stack *s, void *out) {
    if (s->len == 0) return 0;
    s->len--;
    memcpy(out, s->data + s->len * s->size, s->size);
    return 1;
}

const void *stackPeek(const struct Stack *s) {
    return s->len ? s->data + (s->len - 1) * s->size : NULL;
}

void stackFree(struct Stack *s) {
    free(s->data);
    s->data = NULL;
    s->len = s->cap = 0;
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
