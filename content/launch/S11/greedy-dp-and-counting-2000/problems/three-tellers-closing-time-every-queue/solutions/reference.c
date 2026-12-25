#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long ways[102][102], next_[102][102], pre[102][102];

long long total_closing(int n, int m) {
    const long long mod = 1000000007;
    ways[0][0] = 1;
    long long total = 0;
    for (int step = 0; step < n; step++) {
        long long gain = 0;
        for (int e = 0; e <= m; e++) {
            long long run = 0;
            for (int a = 0; a + e <= m; a++) {
                long long passed = (long long)a * (a + 1) / 2 + (long long)a * (m - a);
                gain = (gain + ways[e][a] * passed) % mod;
                run = (run + ways[e][a]) % mod;
                pre[e][a] = run;
            }
        }
        total = (total * m + gain) % mod;
        for (int e = 0; e <= m; e++) {
            for (int p = 0; p + e <= m; p++) {
                long long v = pre[e][m - e] - pre[e][p] + mod;
                if (p >= 1) v += pre[p + e][m - p - e];
                if (e >= 1) v += pre[p][m - p - e];
                next_[e][p] = v % mod;
            }
        }
        memcpy(ways, next_, sizeof(ways));
    }
    for (int e = 0; e <= m; e++)
        for (int a = 0; a + e <= m; a++) total = (total + ways[e][a] * (a + e)) % mod;
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    printf("%lld\n", total_closing(n, m));
    return 0;
}
