#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long p, d; } File;

static int by_due(const void* a, const void* b) {
    long long x = ((const File*)a)->d, y = ((const File*)b)->d;
    return (x > y) - (x < y);
}

/* Return the earliest minute at which all files are done on time, or -1. */
long long earliest_close(long long s, File* home, int n, File* vehicle, int m) {
    static long long h[1005], v[1005], nh[1005], nv[1005];
    const long long INF = 1LL << 60;
    qsort(home, n, sizeof(File), by_due);
    qsort(vehicle, m, sizeof(File), by_due);
    for (int j = 0; j <= m; j++) h[j] = v[j] = INF;
    long long best = INF;
    for (int i = 0; i <= n; i++) {
        for (int j = 0; j <= m; j++) nh[j] = nv[j] = INF;
        if (i > 0) {
            for (int j = 0; j <= m; j++) {
                long long a = h[j], b = v[j] + s;
                long long t = (a < b ? a : b) + home[i - 1].p;
                if (i == 1 && j == 0) t = home[0].p;
                if (t <= home[i - 1].d) nh[j] = t;
            }
        }
        for (int j = 1; j <= m; j++) {
            long long a = nv[j - 1], b = nh[j - 1] + s;
            long long t = (a < b ? a : b) + vehicle[j - 1].p;
            if (i == 0 && j == 1) t = vehicle[0].p;
            if (t <= vehicle[j - 1].d) nv[j] = t;
        }
        for (int j = 0; j <= m; j++) {
            h[j] = nh[j];
            v[j] = nv[j];
        }
        best = h[m] < v[m] ? h[m] : v[m];
    }
    return best < INF ? best : -1;
}

int main(void) {
    int n, m;
    long long s;
    if (scanf("%d %d %lld", &n, &m, &s) != 3) return 0;
    File* home = (File*)malloc(n * sizeof(File));
    File* vehicle = (File*)malloc(m * sizeof(File));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &home[i].p, &home[i].d);
    for (int i = 0; i < m; i++) scanf("%lld %lld", &vehicle[i].p, &vehicle[i].d);
    printf("%lld\n", earliest_close(s, home, n, vehicle, m));
    free(home);
    free(vehicle);
    return 0;
}
