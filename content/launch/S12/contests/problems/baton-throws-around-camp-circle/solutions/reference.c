#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long x, long long y) {
    while (y != 0) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

static int by_value(const void* p, const void* q) {
    long long x = *(const long long*)p, y = *(const long long*)q;
    return (x > y) - (x < y);
}

/* n scouts in a circle, a[0..m-1] is the card. Return how many scouts ever hold the baton. */
long long holders(long long n, int m, const long long* a) {
    long long total = 0;
    for (int i = 0; i < m; i++) total = (total + a[i]) % n;
    long long g = common(total, n);
    long long* seen = (long long*)malloc(m * sizeof(long long));
    long long at = 0;
    for (int i = 0; i < m; i++) {
        seen[i] = at % g;
        at = (at + a[i]) % n;
    }
    qsort(seen, m, sizeof(long long), by_value);
    long long different = 1;
    for (int i = 1; i < m; i++) if (seen[i] != seen[i - 1]) different++;
    free(seen);
    return different * (n / g);
}

int main(void) {
    long long n;
    int m;
    if (scanf("%lld %d", &n, &m) != 2) return 0;
    long long* a = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%lld", &a[i]);
    printf("%lld\n", holders(n, m, a));
    free(a);
    return 0;
}
