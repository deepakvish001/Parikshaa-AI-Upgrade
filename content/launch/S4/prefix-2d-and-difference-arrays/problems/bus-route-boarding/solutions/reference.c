#include <stdio.h>

/* d has n + 2 boxes: stops 1..n, plus d[n + 1] for a group that rides to the last stop. */
static long long d[100002];

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int j = 0; j < m; j++) {
        int l, r;
        long long x;
        scanf("%d %d %lld", &l, &r, &x);
        d[l] += x;     /* x people get on at stop l */
        d[r + 1] -= x; /* and are gone from stop r + 1 on */
    }
    /* The load at stop i is d[1] + ... + d[i]: a running total, one pass. */
    long long run = 0;
    for (int i = 1; i <= n; i++) {
        run += d[i];
        printf("%lld%c", run, i == n ? '\n' : ' ');
    }
    return 0;
}
