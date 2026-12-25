#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* p, const void* q) {
    long long a = *(const long long*)p, b = *(const long long*)q;
    return a < b ? -1 : a > b;
}
/* x[0..n-1] are the positions (the array may be reordered). Returns the total modulo 1000000007. */
long long total_power(int n, long long* x) {
    const long long mod = 1000000007;
    qsort(x, n, sizeof(long long), up);
    long long w0 = 0, w1 = 0, w2 = 0, t0 = 0, t1 = 0, t2 = 0, total = 0;
    for (int i = 0; i < n; i++) {
        long long v = x[i];
        long long square = v * v % mod;
        long long here = (square * t0 % mod - 2 * v % mod * t1 % mod + t2 + mod) % mod;
        total = (total + here) % mod;
        t0 = (2 * t0 + w0 + 2) % mod;
        t1 = (2 * t1 + w1 + 2 * v) % mod;
        t2 = (2 * t2 + w2 + 2 * square) % mod;
        w0 = (2 * w0 + 1) % mod;
        w1 = (2 * w1 + v) % mod;
        w2 = (2 * w2 + square) % mod;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    printf("%lld\n", total_power(n, x));
    free(x);
    return 0;
}
