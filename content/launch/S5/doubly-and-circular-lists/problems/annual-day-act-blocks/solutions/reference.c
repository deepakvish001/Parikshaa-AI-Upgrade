#include <stdio.h>

/* Acts 1..n are the nodes of a doubly linked list with two sentinels:
   node 0 is HEAD (before the first act) and node n + 1 is TAIL (after the last act).
   Because HEAD is node 0, "c = 0" (move to the front) needs no special case. */
#define MAXN 100005
static int prv[MAXN], nxt[MAXN];

void move_block(int a, int b, int c) {
    /* Cut the block a..b out: link the act before a to the act after b. */
    int before = prv[a], after = nxt[b];
    nxt[before] = after;
    prv[after] = before;
    /* Splice the block in right after c (c = 0 is HEAD, the front). */
    int rest = nxt[c];
    nxt[c] = a;
    prv[a] = c;
    nxt[b] = rest;
    prv[rest] = b;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int tail = n + 1;
    for (int k = 0; k <= tail; k++) {
        prv[k] = k - 1;
        nxt[k] = k + 1;
    }
    nxt[tail] = -1;
    for (int i = 0; i < m; i++) {
        int a, b, c;
        scanf("%d %d %d", &a, &b, &c);
        move_block(a, b, c);
    }
    int first = 1;
    for (int k = nxt[0]; k != tail; k = nxt[k]) {
        printf(first ? "%d" : " %d", k);
        first = 0;
    }
    printf("\n");
    return 0;
}
