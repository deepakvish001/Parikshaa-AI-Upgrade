#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_height_down(const void* a, const void* b) {
    return *(const int*)b - *(const int*)a;
}

long long total_viewers(int n, int* h, int k) {
    const long long MOD = 1000000007LL;
    long long orders = 1;
    for (int i = 2; i <= n; i++) orders = orders * i % MOD;
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    qsort(h, n, sizeof(int), by_height_down);
    long long total = 0;
    int g = 0;
    for (int i = 0; i < n; i++) {
        while (g < n && h[g] >= h[i]) g++;
        total = (total + (long long)(k < g ? k : g) * inv[g]) % MOD;
    }
    free(inv);
    return total * orders % MOD;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%lld\n", total_viewers(n, h, k));
    free(h);
    return 0;
}
