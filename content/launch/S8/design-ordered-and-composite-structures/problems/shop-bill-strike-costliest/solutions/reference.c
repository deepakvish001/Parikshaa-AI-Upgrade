#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOST 60005
typedef struct {
    int price[MOST], stack[MOST], heap[MOST];
    char gone[MOST];
    int lines, top, size, live;
} Pad;

Pad* pad_new(void) {
    return (Pad*)calloc(1, sizeof(Pad));
}

static int before(Pad* p, int a, int b) {
    return p->price[a] != p->price[b] ? p->price[a] > p->price[b] : a < b;
}

static void pop_top(Pad* p) {
    int last = p->heap[--p->size], i = 0;
    for (;;) {
        int c = 2 * i + 1;
        if (c >= p->size) break;
        if (c + 1 < p->size && before(p, p->heap[c + 1], p->heap[c])) c++;
        if (!before(p, p->heap[c], last)) break;
        p->heap[i] = p->heap[c];
        i = c;
    }
    p->heap[i] = last;
}

int add(Pad* p, int price) {
    int line = p->lines++;
    p->price[line] = price;
    p->stack[p->top++] = line;
    int i = p->size++;
    while (i && before(p, line, p->heap[(i - 1) / 2])) {
        p->heap[i] = p->heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    p->heap[i] = line;
    return ++p->live;
}

int undo(Pad* p) {
    if (!p->live) return 0;
    while (p->gone[p->stack[p->top - 1]]) p->top--;
    int line = p->stack[--p->top];
    p->gone[line] = 1;
    p->live--;
    return p->price[line];
}

int strike_costliest(Pad* p) {
    if (!p->live) return 0;
    while (p->gone[p->heap[0]]) pop_top(p);
    int line = p->heap[0];
    pop_top(p);
    p->gone[line] = 1;
    p->live--;
    return p->price[line];
}

int main(void) {
    int q, price;
    char op;
    if (scanf("%d", &q) != 1) return 0;
    Pad* p = pad_new();
    while (q-- && scanf(" %c", &op) == 1) {
        if (op == 'U') printf("%d\n", undo(p));
        else if (op == 'S') printf("%d\n", strike_costliest(p));
        else if (scanf("%d", &price) == 1) printf("%d\n", add(p, price));
    }
    return 0;
}
