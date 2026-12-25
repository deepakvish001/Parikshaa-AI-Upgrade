#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill w with the n weights and return the heaviest, or return -1. */
long long pack_crates(int n, long long k, long long total, long long* w) {
    long long rest = total - k * (k - 1) / 2, spare = n - k;
    if (rest < 0 || (spare == 0 && rest > 0)) return -1;
    long long heavy = 0, low = 0, top = k - 1, cap = k - 1;
    if (k > 0 && rest <= spare * (k - 1)) {
        heavy = 0;
    } else if (k == 0) {
        if (rest < n) return -1;
        heavy = spare;
        low = 1;
        top = (rest + n - 1) / n;
        cap = 0;
    } else {
        heavy = rest / (k + 1);
        if (heavy > spare) heavy = spare;
        if (heavy == 0) return -1;
        low = k + 1;
        long long over = rest - spare * (k - 1);
        top = k - 1 + (over + heavy - 1) / heavy;
        if (top < k + 1) top = k + 1;
    }
    long long left = rest - heavy * low;
    for (long long i = 0; i < k; i++) w[i] = i;
    for (long long i = 0; i < spare; i++) {
        long long base = i < heavy ? low : 0, roof = i < heavy ? top : cap;
        long long add = roof - base;
        if (left < add) add = left;
        left -= add;
        w[k + i] = base + add;
    }
    return top;
}

int main(void) {
    int n;
    long long k, total;
    if (scanf("%d %lld %lld", &n, &k, &total) != 3) return 0;
    long long* w = (long long*)malloc(n * sizeof(long long));
    long long top = pack_crates(n, k, total, w);
    printf("%lld\n", top);
    if (top != -1) {
        for (int i = 0; i < n; i++) printf("%lld ", w[i]);
        printf("\n");
    }
    free(w);
    return 0;
}
