#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long most_data(int k, int n, const long long* g) {
    const long long none = -1000000000000000000LL;
    static long long cur[101][3], later[101][3];
    for (int u = 0; u <= k; u++)
        for (int p = 0; p < 3; p++) cur[u][p] = none;
    cur[0][0] = 0;
    for (int i = 0; i < n; i++) {
        for (int used = 0; used <= k; used++)
            for (int p = 0; p < 3; p++) {
                long long top = none;
                for (int q = 0; q < 3; q++) {
                    int before = used - abs(p - q);
                    if (before >= 0 && cur[before][q] + g[3 * i + p] > top) top = cur[before][q] + g[3 * i + p];
                }
                later[used][p] = top;
            }
        for (int u = 0; u <= k; u++)
            for (int p = 0; p < 3; p++) cur[u][p] = later[u][p];
    }
    long long best = none;
    for (int u = 0; u <= k; u++)
        for (int p = 0; p < 3; p++)
            if (cur[u][p] > best) best = cur[u][p];
    return best;
}

int main(void) {
    int n, k;
    static long long g[30000];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < 3 * n; i++) scanf("%lld", &g[i]);
    printf("%lld\n", most_data(k, n, g));
    return 0;
}
