#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* masks[j] has bit x-1 set when check x needs panel j. */
long long open_cost(int n, const int* d, int m, const int* weight, const int* masks) {
    int size = 1 << n, full = size - 1;
    long long* inside = (long long*)calloc(size, sizeof(long long));
    long long* best = (long long*)calloc(size, sizeof(long long));
    for (int j = 0; j < m; j++) inside[masks[j]] += weight[j];
    for (int b = 0; b < n; b++)
        for (int mask = 0; mask < size; mask++)
            if (mask >> b & 1) inside[mask] += inside[mask ^ (1 << b)];
    for (int mask = 1; mask < size; mask++) {
        long long outside = inside[full] - inside[full ^ mask], low = -1;
        for (int j = 0; j < n; j++) {
            if (!(mask >> j & 1)) continue;
            int rest = mask ^ (1 << j);
            long long value = best[rest] + d[j] * (outside - inside[rest]);
            if (low < 0 || value < low) low = value;
        }
        best[mask] = low;
    }
    long long answer = best[full];
    free(inside);
    free(best);
    return answer;
}

int main(void) {
    static int d[20], weight[10005], masks[10005];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &d[i]) != 1) return 0;
    for (int j = 0; j < m; j++) {
        int k, x;
        if (scanf("%d %d", &weight[j], &k) != 2) return 0;
        for (int t = 0; t < k; t++) {
            if (scanf("%d", &x) != 1) return 0;
            masks[j] |= 1 << (x - 1);
        }
    }
    printf("%lld\n", open_cost(n, d, m, weight, masks));
    return 0;
}
