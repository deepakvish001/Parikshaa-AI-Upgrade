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

/* t[i * n + j] is the minutes if driver i picks up actor j. */
long long least_overtime(int n, int k, const int* t) {
    static long long u[MC], v[MC];
    static int p[MC];
    char wanted[128] = {0};
    wanted[0] = 1;
    for (int i = 0; i < n * n; i++) wanted[t[i]] = 1;
    long long best = 1000000000;
    for (int limit = 0; limit <= 100; limit++) {
        if (!wanted[limit]) continue;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) A[i][j] = t[i * n + j] > limit ? t[i * n + j] - limit : 0;
        hungarian(n, n, u, v, p);
        long long bill = (long long)k * limit - v[0];
        if (bill < best) best = bill;
    }
    return best;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    static int t[1024];
    for (int i = 0; i < n * n; i++) scanf("%d", &t[i]);
    printf("%lld\n", least_overtime(n, k, t));
    return 0;
}
