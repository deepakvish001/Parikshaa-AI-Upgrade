#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* Forward costs p a notch, backward q. Returns the smallest total. */
long long least_energy(int n, long long M, long long p, long long q, long long* a) {
    qsort(a, n, sizeof(long long), by_value);
    long long* b = (long long*)malloc(2 * n * sizeof(long long));
    long long* pre = (long long*)calloc(2 * n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        b[i] = a[i];
        b[i + n] = a[i] + M;
    }
    for (int i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + b[i];
    long long reach = q * M / (p + q), best = -1;
    int lo = 0, mid = 0, hi = 0;
    for (int k = 0; k < n; k++) {
        long long x = a[k] + M;
        while (hi < 2 * n && b[hi] <= x) hi++;
        while (b[lo] <= x - M) lo++;
        while (b[mid] < x - reach) mid++;
        long long back = q * ((M - x) * (mid - lo) + pre[mid] - pre[lo]);
        long long forth = p * (x * (hi - mid) - (pre[hi] - pre[mid]));
        long long total = back + forth;
        if (best < 0 || total < best) best = total;
    }
    free(b);
    free(pre);
    return best;
}

int main(void) {
    int n;
    long long M, p, q;
    if (scanf("%d %lld %lld %lld", &n, &M, &p, &q) != 4) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", least_energy(n, M, p, q, a));
    free(a);
    return 0;
}
