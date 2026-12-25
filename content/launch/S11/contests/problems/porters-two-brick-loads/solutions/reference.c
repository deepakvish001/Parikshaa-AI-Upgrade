#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) { int a = *(const int*)x, b = *(const int*)y; return (a > b) - (a < b); }

/* Returns the number of best ways to pair the bricks, modulo 998244353. */
int count_splits(int n, int* weight) {
    const long long mod = 998244353;
    qsort(weight, n, sizeof(int), by_value);
    long long limit = 0;
    for (int i = 0; i < n / 2; i++) {
        long long load = (long long)weight[i] + weight[n - 1 - i];
        if (load > limit) limit = load;
    }
    long long result = 1;
    int k = 0;
    while (k < n && 2LL * weight[n - 1 - k] > limit) {
        long long rest = limit - weight[n - 1 - k];
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (weight[mid] <= rest) lo = mid + 1;
            else hi = mid;
        }
        result = result * (lo - k) % mod;
        k++;
    }
    for (int choices = n - 2 * k - 1; choices > 0; choices -= 2) result = result * choices % mod;
    return (int)result;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* weight = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &weight[i]);
    printf("%d\n", count_splits(n, weight));
    free(weight);
    return 0;
}
