#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* value[i] is for peak i + 1, rope k joins u[k] and v[k]. Return the margin. */
long long best_margin(int n, const long long* value, int m, const int* u, const int* v) {
    int around[20] = {0};
    for (int i = 0; i < m; i++) {
        around[u[i] - 1] |= 1 << i;
        around[v[i] - 1] |= 1 << i;
    }
    long long* best = (long long*)calloc(1 << m, sizeof(long long));
    for (int mask = (1 << m) - 2; mask >= 0; mask--) {
        long long top = 0;
        int seen = 0;
        for (int i = 0; i < m; i++) {
            if (mask >> i & 1) continue;
            int after = mask | 1 << i;
            int x = u[i] - 1, y = v[i] - 1;
            long long gain = 0;
            if ((after & around[x]) == around[x]) gain = value[x];
            if ((after & around[y]) == around[y]) gain += value[y];
            long long score = gain ? gain + best[after] : -best[after];
            if (!seen || score > top) top = score;
            seen = 1;
        }
        best[mask] = top;
    }
    long long answer = best[0];
    free(best);
    return answer;
}

int main(void) {
    int n, m, u[20], v[20];
    long long value[20];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &value[i]);
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", best_margin(n, value, m, u, v));
    return 0;
}
