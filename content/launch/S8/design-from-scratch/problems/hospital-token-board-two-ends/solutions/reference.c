#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int k, head, held;
    long long sum;
    int* ring;
} TokenBoard;

void board_init(TokenBoard* b, int k) {
    b->k = k;
    b->head = 0;
    b->held = 0;
    b->sum = 0;
    b->ring = (int*)calloc(k, sizeof(int));
}

int pop_left(TokenBoard* b) {
    if (b->held == 0) return -1;
    int x = b->ring[b->head];
    b->head = (b->head + 1) % b->k;
    b->held--;
    b->sum -= x;
    return x;
}

int pop_right(TokenBoard* b) {
    if (b->held == 0) return -1;
    int x = b->ring[(b->head + b->held - 1) % b->k];
    b->held--;
    b->sum -= x;
    return x;
}

int push_left(TokenBoard* b, int x) {
    int out = -1;
    if (b->held == b->k) out = pop_right(b);
    b->head = (b->head + b->k - 1) % b->k;
    b->ring[b->head] = x;
    b->held++;
    b->sum += x;
    return out;
}

int push_right(TokenBoard* b, int x) {
    int out = -1;
    if (b->held == b->k) out = pop_left(b);
    b->ring[(b->head + b->held) % b->k] = x;
    b->held++;
    b->sum += x;
    return out;
}

long long total(TokenBoard* b) {
    return b->sum;
}

int main(void) {
    int q, k;
    if (scanf("%d %d", &q, &k) != 2) return 0;
    TokenBoard board;
    board_init(&board, k);
    while (q--) {
        char op[12];
        int x;
        scanf("%11s", op);
        if (strcmp(op, "pushleft") == 0) {
            scanf("%d", &x);
            printf("%d\n", push_left(&board, x));
        } else if (strcmp(op, "pushright") == 0) {
            scanf("%d", &x);
            printf("%d\n", push_right(&board, x));
        } else if (strcmp(op, "popleft") == 0) {
            printf("%d\n", pop_left(&board));
        } else if (strcmp(op, "popright") == 0) {
            printf("%d\n", pop_right(&board));
        } else {
            printf("%lld\n", total(&board));
        }
    }
    return 0;
}
