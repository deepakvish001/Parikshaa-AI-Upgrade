#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
long long x = *(const long long*)a, y = *(const long long*)b;
return (x > y) - (x < y);
}

/* Sum of K*K over all 2^n sets, modulo 998244353. */
long long snapshot_cost(int n, long long L, long long* p) {
    const long long M = 998244353;
    qsort(p, n, sizeof(long long), by_value);
    long long* power = (long long*)calloc(n + 1, sizeof(long long));
    long long* ways = (long long*)calloc(n, sizeof(long long));
    long long* order = (long long*)calloc(n, sizeof(long long));
    int* after = (int*)calloc(n, sizeof(int));
    power[0] = 1;
    for (int i = 1; i <= n; i++) power[i] = power[i - 1] * 2 % M;
    for (int i = 0, end = 0; i < n; i++) {
        while (end < n && p[end] <= p[i] + L) end++;
        after[i] = end;
    }
    long long open_ways = 0, open_order = 0, total = 0;
    for (int i = 0, j = 0; i < n; i++) {
        while (p[j] + L < p[i]) {
            long long space = power[after[j] - j - 1];
            open_ways = (open_ways + ways[j] * space) % M;
            open_order = (open_order + (order[j] + ways[j]) % M * space) % M;
            j++;
        }
        ways[i] = (1 + open_ways) % M;
        order[i] = (1 + open_order) % M;
        total = (total + (2 * order[i] - ways[i] + M) % M * power[n - 1 - i]) % M;
    }
    return total;
}

int main(void) {
    int n;
    long long L;
    if (scanf("%d %lld", &n, &L) != 2) return 0;
    long long* p = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &p[i]);
    printf("%lld\n", snapshot_cost(n, L, p));
    return 0;
}
