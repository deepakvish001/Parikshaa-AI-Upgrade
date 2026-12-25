#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_flights(int n, int m, const int* u, const int* v, const int* w, long long budget, int k) {
    const long long INF = 1LL << 60;
    long long before[501], now[501];
    for (int i = 0; i <= n; i++) before[i] = INF;
    before[1] = 0;
    for (int used = 1; used <= k; used++) {
        memcpy(now, before, sizeof(now));
        for (int i = 0; i < m; i++) {
            if (before[u[i]] < INF && before[u[i]] + w[i] < now[v[i]]) now[v[i]] = before[u[i]] + w[i];
        }
        if (now[n] < INF && now[n] <= budget) return used;
        memcpy(before, now, sizeof(now));
    }
    return -1;
}

int main(void) {
    static int u[2000], v[2000], w[2000];
    int n, m, k;
    long long budget;
    if (scanf("%d %d %lld %d", &n, &m, &budget, &k) != 4) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%d\n", fewest_flights(n, m, u, v, w, budget, k));
    return 0;
}
