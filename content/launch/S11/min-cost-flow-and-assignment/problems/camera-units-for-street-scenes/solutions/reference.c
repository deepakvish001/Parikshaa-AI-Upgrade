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

/* Scene i runs from s[i] to e[i] at metre x[i]. */
long long cheapest_shoot(int n, int h, const int* s, const int* e, const int* x) {
    for (int j = 0; j < n; j++) {
        for (int i = 0; i < n; i++) {
            int walk = abs(x[i] - x[j]);
            A[j][i] = e[i] + walk <= s[j] ? walk : 1000000000;
            A[j][n + i] = h;
        }
    }
    static long long u[MC], v[MC];
    static int p[MC];
    hungarian(n, 2 * n, u, v, p);
    long long total = 0;
    for (int j = 1; j <= 2 * n; j++)
        if (p[j]) total += A[p[j] - 1][j - 1];
    return total;
}

int main(void) {
    int n, h;
    if (scanf("%d %d", &n, &h) != 2) return 0;
    static int s[128], e[128], x[128];
    for (int i = 0; i < n; i++) scanf("%d %d %d", &s[i], &e[i], &x[i]);
    printf("%lld\n", cheapest_shoot(n, h, s, e, x));
    return 0;
}
