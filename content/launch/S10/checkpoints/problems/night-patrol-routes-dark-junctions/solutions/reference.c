#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
typedef struct { long long t; int x; } Dark;
static int by_time(const void* a, const void* b) {
    long long p = ((const Dark*)a)->t, r = ((const Dark*)b)->t;
    return p < r ? -1 : p > r;
}
/* road i goes from u[i] to v[i]; junction x[i] is dark at minute t[i]. Returns the routes modulo 10^9 + 7. */
long long count_routes(int n, int m, const int* u, const int* v, int k, const long long* t, const int* x, long long total) {
    static long long power[64][30][30];
    static Dark dark[505];
    memset(power, 0, sizeof(power));
    for (int i = 0; i < m; i++) power[0][u[i] - 1][v[i] - 1] = 1;
    for (int p = 1; (total >> p) > 0; p++)
        for (int i = 0; i < n; i++)
            for (int h = 0; h < n; h++)
                for (int j = 0; j < n; j++) power[p][i][j] = (power[p][i][j] + power[p - 1][i][h] * power[p - 1][h][j]) % MOD;
    for (int i = 0; i < k; i++) {
        dark[i].t = t[i];
        dark[i].x = x[i];
    }
    qsort(dark, k, sizeof(Dark), by_time);
    dark[k].t = total;
    dark[k].x = 0;
    long long ways[30] = {0}, moved[30];
    ways[0] = 1;
    long long now = 0;
    for (int i = 0; i <= k; i++) {
        long long gap = dark[i].t - now;
        for (int j = 0; gap > 0; j++, gap >>= 1) {
            if (!(gap & 1)) continue;
            memset(moved, 0, sizeof(moved));
            for (int a = 0; a < n; a++)
                for (int b = 0; b < n; b++) moved[b] = (moved[b] + ways[a] * power[j][a][b]) % MOD;
            memcpy(ways, moved, sizeof(ways));
        }
        now = dark[i].t;
        if (dark[i].x) ways[dark[i].x - 1] = 0;
    }
    long long routes = 0;
    for (int a = 0; a < n; a++) routes = (routes + ways[a]) % MOD;
    return routes;
}

int main(void) {
    int n, m, k;
    long long total;
    static int u[905], v[905], x[505];
    static long long t[505];
    if (scanf("%d %d %d %lld", &n, &m, &k, &total) != 4) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < k; i++) scanf("%lld %d", &t[i], &x[i]);
    printf("%lld\n", count_routes(n, m, u, v, k, t, x, total));
    return 0;
}
