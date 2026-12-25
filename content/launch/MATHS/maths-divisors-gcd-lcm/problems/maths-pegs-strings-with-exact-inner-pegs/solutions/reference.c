#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const long long MOD = 1000000007LL;

long long count_strings(long long w, long long h, long long k) {
    long long g = k + 1;
    long long total = 0;
    if (g <= w) total = (total + (h + 1) * (w + 1 - g)) % MOD;
    if (g <= h) total = (total + (w + 1) * (h + 1 - g)) % MOD;
    int limit = (w < h ? w : h) / g;
    int* mu = (int*)malloc((limit + 1) * sizeof(int));
    char* composite = (char*)calloc(limit + 1, 1);
    for (int i = 0; i <= limit; i++) mu[i] = 1;
    for (int p = 2; p <= limit; p++) {
        if (composite[p]) continue;
        for (int v = p; v <= limit; v += p) {
            if (v > p) composite[v] = 1;
            mu[v] = -mu[v];
        }
        for (long long v = (long long)p * p; v <= limit; v += (long long)p * p) mu[v] = 0;
    }
    for (int d = 1; d <= limit; d++) {
        long long step = g * d;
        long long cw = w / step, ch = h / step;
        long long across = (cw * (w + 1) - step * cw * (cw + 1) / 2) % MOD;
        long long up = (ch * (h + 1) - step * ch * (ch + 1) / 2) % MOD;
        total = (total + 2 * mu[d] * (across * up % MOD) + 2 * MOD) % MOD;
    }
    free(mu);
    free(composite);
    return total;
}

int main(void) {
    long long w, h, k;
    if (scanf("%lld %lld %lld", &w, &h, &k) != 3) return 0;
    printf("%lld\n", count_strings(w, h, k));
    return 0;
}
