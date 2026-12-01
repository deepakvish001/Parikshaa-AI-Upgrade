#include <stdio.h>
#include <stdlib.h>

/* Friends 1..n sit in a circle: a circular doubly linked list in two arrays. */
void leave_order(int n, const long long *chits, int *order) {
    int *nxt = malloc(sizeof(int) * (n + 1));
    int *prv = malloc(sizeof(int) * (n + 1));
    for (int p = 1; p <= n; p++) {
        nxt[p] = p % n + 1;
        prv[p] = (p - 2 + n) % n + 1;
    }
    int cur = 1;
    long long r = n;
    for (int i = 0; i < n; i++) {
        /* m places ahead is also r - m places back: walk the shorter way. */
        long long m = (chits[i] - 1) % r;
        if (m <= r - m) {
            for (long long s = 0; s < m; s++) cur = nxt[cur];
        } else {
            for (long long s = 0; s < r - m; s++) cur = prv[cur];
        }
        int victim = cur;
        order[i] = victim;
        int before = prv[victim], after = nxt[victim];
        nxt[before] = after;
        prv[after] = before;
        cur = after;
        r--;
    }
    free(nxt);
    free(prv);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *chits = malloc(sizeof(long long) * n);
    int *order = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &chits[i]);
    leave_order(n, chits, order);
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", order[i]);
    printf("\n");
    free(chits);
    free(order);
    return 0;
}
