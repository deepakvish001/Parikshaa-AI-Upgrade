#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The pile of peda boxes is a stack on an array of size q: pile[0..top-1]. */
int *pile;
int top = 0;
long long cost = 0;

/* Put box w on top. Handling one box costs 1. */
void add_box(int w) {
    pile[top++] = w;
    cost += 1;
}

/* Sell up to k boxes from the top: the work is min(k, size), never k. */
long long sell_boxes(long long k) {
    long long m = k < top ? k : top;
    top -= (int)m;
    cost += m;
    return m;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    pile = malloc(sizeof(int) * (q + 1));
    char op[8];
    for (int i = 0; i < q; i++) {
        long long v;
        scanf("%7s %lld", op, &v);
        if (strcmp(op, "add") == 0) add_box((int)v);
        else sell_boxes(v);
    }
    printf("%lld\n", cost);
    if (top == 0) printf("EMPTY\n");
    else printf("%d\n", pile[top - 1]);
    return 0;
}
