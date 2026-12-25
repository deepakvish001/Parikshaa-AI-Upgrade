#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Return the number of pairs added over all groups, modulo 1000000007. */
long long total_pairs(int n, int* x, int gap) {
    static long long born_ways[100005], born_sum[100005];
    qsort(x, n, sizeof(int), by_value);
    long long free_ways = 1, free_sum = 0, open_ways = 0, open_sum = 0;
    int old = 0;
    for (int i = 0; i < n; i++) {
        while (old < i && x[i] - x[old] > gap) {
            free_ways = (free_ways + born_ways[old]) % MOD;
            free_sum = (free_sum + born_sum[old]) % MOD;
            open_ways = (open_ways - born_ways[old] + MOD) % MOD;
            open_sum = (open_sum - born_sum[old] + MOD) % MOD;
            old++;
        }
        born_ways[i] = free_ways;
        born_sum[i] = free_sum;
        long long ways = (free_ways + open_ways) % MOD;
        long long sum = (free_sum + open_sum + open_ways) % MOD;
        open_sum = (open_sum + free_sum) % MOD;
        open_ways = ways;
        free_ways = ways;
        free_sum = sum;
    }
    return (free_sum + open_sum) % MOD;
}

int main(void) {
    int n, gap;
    if (scanf("%d %d", &n, &gap) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &x[i]);
    printf("%lld\n", total_pairs(n, x, gap));
    free(x);
    return 0;
}
