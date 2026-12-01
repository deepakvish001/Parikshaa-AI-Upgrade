#include <stdio.h>
#include <stdlib.h>

/* Walk the circle once from stop 1, then answer each ride with modulo arithmetic. */
static int code[30005], nxt[30005], order_[30005], pos_[30005];

void find_stops(int n, int q, long long (*queries)[3], int *ans) {
    /* order_[i] is the i-th stop on the circle; pos_[p] is where stop p sits in that order. */
    int len = 0, p = 1;
    for (;;) {
        pos_[p] = len;
        order_[len++] = p;
        p = nxt[p];
        if (p == 1) break;
    }
    for (int i = 0; i < q; i++) {
        long long a = queries[i][0], s = queries[i][1], t = queries[i][2];
        /* Reduce s and t first, and keep the product in a long long. */
        long long moves = (s % n) * (t % n) % n;
        int end = order_[(pos_[a] + moves) % n];
        ans[i] = code[end];
    }
}

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &code[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &nxt[i]);
    scanf("%d", &q);
    long long (*queries)[3] = malloc(sizeof(long long[3]) * q);
    int *ans = malloc(sizeof(int) * q);
    for (int i = 0; i < q; i++) scanf("%lld %lld %lld", &queries[i][0], &queries[i][1], &queries[i][2]);
    find_stops(n, q, queries, ans);
    for (int i = 0; i < q; i++) printf("%d\n", ans[i]);
    free(queries);
    free(ans);
    return 0;
}
