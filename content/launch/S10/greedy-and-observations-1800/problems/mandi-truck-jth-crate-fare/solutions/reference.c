#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a > b ? 1 : a < b ? -1 : 0;
}

void fare_range(int n, int k, int j, long long* w, long long* low, long long* high) {
    qsort(w, n, sizeof(long long), up);
    int t = n / k;
    *low = 0;
    *high = 0;
    for (int i = 1; i <= t; i++) {
        *low += w[i * j - 1];
        *high += w[n - i * (k - j + 1)];
    }
}

int main(void) {
    int n, k, j;
    if (scanf("%d %d %d", &n, &k, &j) != 3) return 0;
    long long* w = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    long long low, high;
    fare_range(n, k, j, w, &low, &high);
    printf("%lld %lld\n", low, high);
    return 0;
}
