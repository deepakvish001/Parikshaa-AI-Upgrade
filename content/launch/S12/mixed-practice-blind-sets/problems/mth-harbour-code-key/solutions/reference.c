#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the m-th smallest key with at most k falls, or -1. */
int mth_key(const int* a, int n, int k, int m) {
    int cost[30][2] = {{0}};
    for (int i = 0; i + 1 < n; i++) {
        if (a[i] == a[i + 1]) continue;
        int h = 31 - __builtin_clz(a[i] ^ a[i + 1]);
        cost[h][a[i] > a[i + 1] ? 0 : 1]++;
    }
    if (k > n - 1) k = n - 1;
    long long* ways = (long long*)calloc(31 * (size_t)(k + 1), sizeof(long long));
    int w = k + 1;
    for (int s = 0; s <= k; s++) ways[s] = 1;
    for (int h = 0; h < 30; h++)
        for (int s = 0; s <= k; s++) {
            long long value = 0;
            if (s >= cost[h][0]) value += ways[h * w + s - cost[h][0]];
            if (s >= cost[h][1]) value += ways[h * w + s - cost[h][1]];
            ways[(h + 1) * w + s] = value;
        }
    if (ways[30 * w + k] < m) {
        free(ways);
        return -1;
    }
    long long left = m;
    int x = 0;
    for (int h = 29; h >= 0; h--) {
        long long zero = k >= cost[h][0] ? ways[h * w + k - cost[h][0]] : 0;
        if (left > zero) {
            left -= zero;
            k -= cost[h][1];
            x |= 1 << h;
        } else {
            k -= cost[h][0];
        }
    }
    free(ways);
    return x;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", mth_key(a, n, k, m));
    free(a);
    return 0;
}
