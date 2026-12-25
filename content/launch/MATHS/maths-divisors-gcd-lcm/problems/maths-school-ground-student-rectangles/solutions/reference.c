#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_shapes(long long n, long long max_rows, long long max_cols) {
    long long total = 0;
    for (long long d = 1; d * d <= n; d++) {
        if (n % d != 0) continue;
        long long e = n / d;
        if (d <= max_rows && e <= max_cols) total++;
        if (d != e && e <= max_rows && d <= max_cols) total++;
    }
    return total;
}

int main(void) {
    long long n, max_rows, max_cols;
    if (scanf("%lld %lld %lld", &n, &max_rows, &max_cols) != 3) return 0;
    printf("%lld\n", count_shapes(n, max_rows, max_cols));
    return 0;
}
