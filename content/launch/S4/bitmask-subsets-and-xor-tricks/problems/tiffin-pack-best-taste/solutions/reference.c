#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long w[20], t[20];   /* dish i is bit i of a mask */
    for (int i = 0; i < n; i++) scanf("%lld %lld", &w[i], &t[i]);
    int full = 1 << n;
    long long *wsum = calloc((size_t)full, sizeof(long long));
    long long *tsum = calloc((size_t)full, sizeof(long long));
    for (int mask = 1; mask < full; mask++) {
        int low = mask & -mask;
        int i = __builtin_ctz(low);
        int rest = mask ^ low;
        wsum[mask] = wsum[rest] + w[i];
        tsum[mask] = tsum[rest] + t[i];
    }
    /* (weight << 20) | mask sorts the packs by weight; weight < 2^35, so it fits in 64 bits */
    long long *key = malloc(sizeof(long long) * (size_t)full);
    for (int m = 0; m < full; m++) key[m] = (wsum[m] << 20) | m;
    qsort(key, (size_t)full, sizeof(long long), cmp);
    long long *ws = malloc(sizeof(long long) * (size_t)(full + 1));
    long long *bs = malloc(sizeof(long long) * (size_t)(full + 1));
    int len = 1;
    ws[0] = 0;
    bs[0] = 0;
    for (int j = 0; j < full; j++) {
        int m = (int)(key[j] & (full - 1));
        if (tsum[m] > bs[len - 1]) {
            ws[len] = wsum[m];
            bs[len] = tsum[m];
            len++;
        }
    }
    char *out = malloc((size_t)q * 24 + 1);
    size_t olen = 0;
    while (q--) {
        long long cap;
        scanf("%lld", &cap);
        int lo = 0, hi = len - 1, k = 0;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (ws[mid] <= cap) {
                k = mid;
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        olen += (size_t)sprintf(out + olen, "%lld\n", bs[k]);
    }
    fwrite(out, 1, olen, stdout);
    free(out); free(ws); free(bs); free(key); free(wsum); free(tsum);
    return 0;
}
