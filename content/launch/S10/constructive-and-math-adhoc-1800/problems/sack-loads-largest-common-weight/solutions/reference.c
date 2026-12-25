#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill sacks with the k weights and return g, or return -1. */
long long split_load(long long w, int k, long long lo, long long hi, long long* sacks) {
    long long best = 0;
    for (long long d = 1; d * d <= w; d++) {
        if (w % d != 0) continue;
        long long pair[2] = {d, w / d};
        for (int j = 0; j < 2; j++) {
            long long g = pair[j];
            long long low = (lo + g - 1) / g;
            if (g > best && low <= hi / g && k * low <= w / g && w / g <= k * (hi / g)) best = g;
        }
    }
    if (best == 0) return -1;
    long long share = w / best / k, extra = w / best % k;
    for (int i = 0; i < k; i++) sacks[i] = best * (share + (i < extra ? 1 : 0));
    return best;
}

int main(void) {
    long long w, lo, hi;
    int k;
    if (scanf("%lld %d %lld %lld", &w, &k, &lo, &hi) != 4) return 0;
    long long* sacks = (long long*)malloc(k * sizeof(long long));
    long long g = split_load(w, k, lo, hi, sacks);
    printf("%lld\n", g);
    if (g != -1) {
        for (int i = 0; i < k; i++) printf("%lld ", sacks[i]);
        printf("\n");
    }
    free(sacks);
    return 0;
}
