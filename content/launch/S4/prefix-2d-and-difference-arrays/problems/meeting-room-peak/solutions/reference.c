#include <stdio.h>

static int d[1000001];
static int bs[50000], be[50000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int T = 0; /* the last minute any booking ends */
    for (int j = 0; j < n; j++) {
        scanf("%d %d", &bs[j], &be[j]);
        if (be[j] > T) T = be[j];
    }
    /* d[t] = rooms taken at minute t minus rooms taken at minute t - 1. Index e <= T <= 10^6. */
    for (int j = 0; j < n; j++) {
        d[bs[j]] += 1; /* in use from minute s ... */
        d[be[j]] -= 1; /* ... up to, not including, minute e */
    }
    int cur = 0, best = 0, at = 0;
    for (int t = 0; t < T; t++) {
        cur += d[t];
        if (cur > best) { /* strictly larger: on a tie the earlier minute stays */
            best = cur;
            at = t;
        }
    }
    printf("%d %d\n", best, at);
    return 0;
}
