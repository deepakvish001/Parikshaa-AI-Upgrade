#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? 1 : a > b ? -1 : 0;
}

/* printers holds t, c, r for each printer. Returns the smallest minute with m gears. */
long long earliest_minute(int n, const long long* printers, int k, long long m) {
    long long low = 0, high = -1;
    for (int i = 0; i < n; i++) {
        long long t = printers[3 * i], c = printers[3 * i + 1], r = printers[3 * i + 2];
        long long bound = (m + c - 1) / c * (c * t + r);
        if (high < 0 || bound < high) high = bound;
    }
    long long* made = (long long*)malloc(n * sizeof(long long));
    while (high - low > 1) {
        long long mid = (low + high) / 2;
        for (int i = 0; i < n; i++) {
            long long t = printers[3 * i], c = printers[3 * i + 1], length = c * t + printers[3 * i + 2];
            long long part = mid % length / t;
            long long count = mid / length * c + (part < c ? part : c);
            made[i] = count < m ? count : m;
        }
        qsort(made, n, sizeof(long long), larger_first);
        long long total = 0;
        for (int i = 0; i < k; i++) total += made[i];
        if (total >= m) high = mid;
        else low = mid;
    }
    free(made);
    return high;
}

int main(void) {
    int n, k;
    long long m;
    if (scanf("%d %d %lld", &n, &k, &m) != 3) return 0;
    long long* printers = (long long*)malloc(3 * (size_t)n * sizeof(long long));
    for (int i = 0; i < 3 * n; i++) scanf("%lld", &printers[i]);
    printf("%lld\n", earliest_minute(n, printers, k, m));
    free(printers);
    return 0;
}
