#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int have[100001], older[100001], newer[100001];
    int tail[60002], up[60002], down[60002];
} Board;

Board* board_new(void) {
    return (Board*)calloc(1, sizeof(Board));
}

static void join(Board* b, int dish, int c, int after) {
    if (!b->tail[c]) {
        int higher = b->up[after];
        b->up[after] = c;
        b->down[c] = after;
        b->up[c] = higher;
        b->down[higher] = c;
    }
    int last = b->tail[c];
    b->older[dish] = last;
    b->newer[dish] = 0;
    if (last) b->newer[last] = dish;
    b->tail[c] = dish;
    b->have[dish] = c;
}

static void leave(Board* b, int dish) {
    int c = b->have[dish], old = b->older[dish], nw = b->newer[dish];
    if (old) b->newer[old] = nw;
    if (nw) b->older[nw] = old;
    else b->tail[c] = old;
    if (!b->tail[c]) {
        b->up[b->down[c]] = b->up[c];
        b->down[b->up[c]] = b->down[c];
    }
    b->have[dish] = 0;
}

int order(Board* b, int dish) {
    int c = b->have[dish];
    if (c) leave(b, dish);
    join(b, dish, c + 1, !c || b->tail[c] ? c : b->down[c]);
    return c + 1;
}

int cancel(Board* b, int dish) {
    int c = b->have[dish];
    if (!c) return 0;
    leave(b, dish);
    if (c > 1) join(b, dish, c - 1, b->down[c]);
    return c - 1;
}

int drop_dish(Board* b, int dish) {
    int c = b->have[dish];
    if (c) leave(b, dish);
    return c;
}

int hottest(Board* b) {
    return b->tail[b->down[0]];
}

int coldest(Board* b) {
    return b->tail[b->up[0]];
}

int main(void) {
    int q, dish;
    char op;
    if (scanf("%d", &q) != 1) return 0;
    Board* b = board_new();
    while (q-- && scanf(" %c", &op) == 1) {
        if (op == 'H') printf("%d\n", hottest(b));
        else if (op == 'L') printf("%d\n", coldest(b));
        else if (scanf("%d", &dish) == 1)
            printf("%d\n", op == 'O' ? order(b, dish) : op == 'C' ? cancel(b, dish) : drop_dish(b, dish));
    }
    return 0;
}
