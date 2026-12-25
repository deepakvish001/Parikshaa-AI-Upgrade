#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MC 205
static int A[MC][MC];

static void hungarian(int n, int m, long long* u, long long* v, int* p) {
    static int way[MC], used[MC];
    static long long low[MC];
    const long long far = 1000000000000000000LL;
    for (int i = 0; i <= n; i++) u[i] = 0;
    for (int j = 0; j <= m; j++) { v[j] = 0; p[j] = 0; way[j] = 0; }
    for (int i = 1; i <= n; i++) {
        p[0] = i;
        int j0 = 0;
        for (int j = 0; j <= m; j++) { low[j] = far; used[j] = 0; }
        do {
            used[j0] = 1;
            int i0 = p[j0], j1 = 0;
            long long delta = far;
            for (int j = 1; j <= m; j++) {
                if (used[j]) continue;
                long long cur = A[i0 - 1][j - 1] - u[i0] - v[j];
                if (cur < low[j]) { low[j] = cur; way[j] = j0; }
                if (low[j] < delta) { delta = low[j]; j1 = j; }
            }
            for (int j = 0; j <= m; j++) {
                if (used[j]) { u[p[j]] += delta; v[j] -= delta; }
                else low[j] -= delta;
            }
            j0 = j1;
        } while (p[j0] != 0);
        while (j0) {
            int j1 = way[j0];
            p[j0] = p[j1];
            j0 = j1;
        }
    }
}

/* d[i * m + j] is the fare of actor i to room j. */
long long cheapest_rooms(int n, int m, const int* f, const int* cap, const int* d) {
    static long long u[MC], v[MC];
    static int p[MC];
    long long best = -1;
    for (int mask = 1; mask < (1 << m); mask++) {
        long long rent = 0;
        int places[64], s = 0;
        for (int j = 0; j < m; j++)
            if (mask >> j & 1) {
                rent += f[j];
                for (int k = 0; k < cap[j]; k++) places[s++] = j;
            }
        if (s < n) continue;
        for (int i = 0; i < n; i++)
            for (int k = 0; k < s; k++) A[i][k] = d[i * m + places[k]];
        hungarian(n, s, u, v, p);
        long long total = rent - v[0];  // viz: tried
        if (best < 0 || total < best) best = total;
    }
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    static int f[16], cap[16], d[256];
    for (int j = 0; j < m; j++) scanf("%d", &f[j]);
    for (int j = 0; j < m; j++) scanf("%d", &cap[j]);
    for (int i = 0; i < n * m; i++) scanf("%d", &d[i]);
    printf("%lld\n", cheapest_rooms(n, m, f, cap, d));
    return 0;
}
