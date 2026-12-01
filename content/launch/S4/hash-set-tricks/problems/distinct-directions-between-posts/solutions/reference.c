#include <stdio.h>
#include <stdlib.h>

/* C has no built-in hash set, so this version stores every reduced, sign-fixed direction as
   1 packed 64-bit number, sorts them, and counts the different values. */
static long long gcd_abs(long long a, long long b) {
    if (a < 0) a = -a;
    if (b < 0) b = -b;
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static int cmp(const void *p, const void *q) {
    long long a = *(const long long *)p, b = *(const long long *)q;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *x = malloc(sizeof(long long) * (size_t)n), *y = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    const long long OFF = 2000000000LL, W = 4000000001LL;
    size_t cap = (size_t)n * (size_t)(n > 0 ? n - 1 : 0) / 2 + 1, m = 0;
    long long *keys = malloc(sizeof(long long) * cap);
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            long long dx = x[j] - x[i], dy = y[j] - y[i];
            long long g = gcd_abs(dx, dy);
            if (g == 0) continue;
            dx /= g;
            dy /= g;
            if (dx < 0 || (dx == 0 && dy < 0)) {
                dx = -dx;
                dy = -dy;
            }
            keys[m++] = dx * W + (dy + OFF);
        }
    }
    qsort(keys, m, sizeof(long long), cmp);
    long long distinct = 0;
    for (size_t k = 0; k < m; k++)
        if (k == 0 || keys[k] != keys[k - 1]) distinct++;
    printf("%lld\n", distinct);
    free(keys);
    free(x);
    free(y);
    return 0;
}
