#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[0..n-1] are the stone times. Return the smallest total, or -1. */
long long cheapest_crossing(int n, const long long* t) {
    const long long INF = 1LL << 60;
    long long (*best)[4] = malloc((n + 2) * sizeof *best);
    for (int p = 0; p <= n + 1; p++)
        for (int k = 0; k < 4; k++) best[p][k] = INF;
    best[0][0] = 0;
    long long low = 0;
    for (int p = 1; p <= n + 1; p++) {
        long long c = p <= n ? t[p - 1] : 0;
        if (c >= 0)
            for (int j = 1; j <= 3 && j <= p; j++)
                for (int k = 0; k < 4; k++)
                    if (k != j && best[p - j][k] + c < best[p][j]) best[p][j] = best[p - j][k] + c;
        low = INF;
        for (int k = 0; k < 4; k++)
            if (best[p][k] < low) low = best[p][k];
    }
    free(best);
    return low >= INF / 2 ? -1 : low;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* t = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    printf("%lld\n", cheapest_crossing(n, t));
    free(t);
    return 0;
}
