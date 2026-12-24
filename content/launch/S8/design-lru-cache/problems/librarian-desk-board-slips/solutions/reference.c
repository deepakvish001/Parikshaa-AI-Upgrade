#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IDS 100001
/* A circle through node 0: nxt[0] is the newest book, prv[0] the oldest. Shelf 0 means no slip. */
typedef struct {
    int capacity, used;
    int prv[IDS], nxt[IDS], shelf[IDS];
} Board;

Board* board_new(int capacity) {
    Board* b = (Board*)calloc(1, sizeof(Board));
    b->capacity = capacity;
    return b;
}

static void take_out(Board* b, int x) {
    b->nxt[b->prv[x]] = b->nxt[x];
    b->prv[b->nxt[x]] = b->prv[x];
}

static void put_first(Board* b, int x) {
    b->prv[x] = 0;
    b->nxt[x] = b->nxt[0];
    b->prv[b->nxt[0]] = x;
    b->nxt[0] = x;
}

int board_look_up(Board* b, int book) {
    if (!b->shelf[book]) return -1;
    take_out(b, book);
    put_first(b, book);
    return b->shelf[book];
}

void board_write(Board* b, int book, int shelf) {
    if (b->shelf[book]) {
        take_out(b, book);
    } else if (b->used == b->capacity) {
        int old = b->prv[0];
        take_out(b, old);
        b->shelf[old] = 0;
    } else {
        b->used++;
    }
    b->shelf[book] = shelf;
    put_first(b, book);
}

int main(void) {
    int capacity, q;
    if (scanf("%d %d", &capacity, &q) != 2) return 0;
    Board* board = board_new(capacity);
    while (q--) {
        char op;
        int book, shelf;
        if (scanf(" %c %d", &op, &book) != 2) break;
        if (op == 'L') printf("%d\n", board_look_up(board, book));
        else if (scanf("%d", &shelf) == 1) board_write(board, book, shelf);
    }
    free(board);
    return 0;
}
