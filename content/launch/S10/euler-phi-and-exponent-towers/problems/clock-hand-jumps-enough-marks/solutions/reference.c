#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_divisor(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* out[j] = how many jumps light at least need[j] marks. */
void count_jumps(long long n, int q, const long long* need, long long* out) {
    static long long pairs[20000][2];
    int size = 1;
    pairs[0][0] = 1;
    pairs[0][1] = 1;
    long long rest = n;
    for (long long p = 2; p * p <= rest; p++) {
        if (rest % p != 0) continue;
        int old = size;
        long long power = 1;
        while (rest % p == 0) {
            rest /= p;
            long long step = power * p - power;
            power *= p;
            for (int i = 0; i < old; i++, size++) {
                pairs[size][0] = pairs[i][0] * power;
                pairs[size][1] = pairs[i][1] * step;
            }
        }
    }
    if (rest > 1) {
        int old = size;
        for (int i = 0; i < old; i++, size++) {
            pairs[size][0] = pairs[i][0] * rest;
            pairs[size][1] = pairs[i][1] * (rest - 1);
        }
    }
    qsort(pairs, size, sizeof(pairs[0]), by_divisor);
    static long long tail[20001];
    tail[size] = 0;
    for (int i = size - 1; i >= 0; i--) tail[i] = tail[i + 1] + pairs[i][1];
    for (int j = 0; j < q; j++) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (pairs[mid][0] < need[j]) lo = mid + 1;
            else hi = mid;
        }
        out[j] = tail[lo];
    }
}

int main(void) {
    long long n;
    int q;
    if (scanf("%lld %d", &n, &q) != 2) return 0;
    long long* need = (long long*)malloc(q * sizeof(long long));
    long long* out = (long long*)calloc(q, sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%lld", &need[i]);
    count_jumps(n, q, need, out);
    for (int i = 0; i < q; i++) printf(i ? " %lld" : "%lld", out[i]);
    printf("\n");
    free(need);
    free(out);
    return 0;
}
