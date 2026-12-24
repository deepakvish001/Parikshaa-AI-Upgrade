#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SPAN 100005
typedef struct {
    int total, stamp, rider;
} Entry;
typedef struct {
    int total[SPAN], stamp[SPAN];
    Entry heap[SPAN];
    int size, turn;
} Board;

Board* board_new(void) {
    return (Board*)calloc(1, sizeof(Board));
}

static int before(Entry a, Entry b) {
    return a.total != b.total ? a.total > b.total : a.stamp < b.stamp;
}

static void pop_top(Board* b) {
    Entry last = b->heap[--b->size];
    int i = 0;
    for (;;) {
        int c = 2 * i + 1;
        if (c >= b->size) break;
        if (c + 1 < b->size && before(b->heap[c + 1], b->heap[c])) c++;
        if (!before(b->heap[c], last)) break;
        b->heap[i] = b->heap[c];
        i = c;
    }
    b->heap[i] = last;
}

static int leader(Board* b) {
    while (b->size && b->stamp[b->heap[0].rider] != b->heap[0].stamp) pop_top(b);
    return b->size ? b->heap[0].rider : 0;
}

int add(Board* b, int rider, int points) {
    b->total[rider] += points;
    b->stamp[rider] = ++b->turn;
    Entry e = {b->total[rider], b->turn, rider};
    int i = b->size++;
    while (i && before(e, b->heap[(i - 1) / 2])) {
        b->heap[i] = b->heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    b->heap[i] = e;
    return leader(b);
}

int leave(Board* b, int rider) {
    b->total[rider] = 0;
    b->stamp[rider] = 0;
    return leader(b);
}

int main(void) {
    int q, rider, points;
    char op;
    if (scanf("%d", &q) != 1) return 0;
    Board* b = board_new();
    while (q-- && scanf(" %c %d", &op, &rider) == 2) {
        if (op == 'L') printf("%d\n", leave(b, rider));
        else if (scanf("%d", &points) == 1) printf("%d\n", add(b, rider, points));
    }
    return 0;
}
