#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long common(long long a, long long b) {
    while (b != 0) {
        long long r = a % b;
        a = b;
        b = r;
    }
    return a < 0 ? -a : a;
}

/* Corner i is at (x[i], y[i]). Returns the smallest k. */
long long smallest_scale(long long m, int n, const long long* x, const long long* y) {
    long long twice = 0, border = 0;
    for (int i = 0; i < n; i++) {
        int j = (i + n - 1) % n;
        twice += x[j] * y[i] - y[j] * x[i];
        border += common(x[i] - x[j], y[i] - y[j]);
    }
    if (twice < 0) twice = -twice;
    long long low = 1, high = 3000000000LL;
    while (low < high) {
        long long mid = (low + high) / 2;
        __int128 roses = ((__int128)twice * mid * mid - (__int128)border * mid) / 2 + 1;
        if (roses >= m) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n;
    long long m;
    if (scanf("%d %lld", &n, &m) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    printf("%lld\n", smallest_scale(m, n, x, y));
    free(x);
    free(y);
    return 0;
}
