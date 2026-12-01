#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char ibuf[1 << 16];
static size_t ilen = 0, ipos = 0;

static int rd(void) {
    if (ipos == ilen) {
        ilen = fread(ibuf, 1, sizeof ibuf, stdin);
        ipos = 0;
        if (ilen == 0) return -1;
    }
    return ibuf[ipos++];
}

static long long next_ll(void) {
    int c = rd();
    while (c < '0' || c > '9') c = rd();
    long long r = 0;
    while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = rd(); }
    return r;
}

int main(void) {
    int t = (int)next_ll();
    char *out = malloc((size_t)t * 40 + 16);
    size_t olen = 0;
    while (t--) {
        int n = (int)next_ll();
        /* 64-bit counts, and a fresh array for every shipment. */
        long long cnt[101];
        memset(cnt, 0, sizeof cnt);
        for (int i = 0; i < n; i++) {
            int c = (int)next_ll();
            long long a = next_ll();
            cnt[c] += a;
        }
        long long pairs = 0, extra = 0;
        for (int c = 1; c <= 100; c++) {
            pairs += cnt[c] / 2;
            extra += cnt[c] % 2;
        }
        olen += sprintf(out + olen, "%lld %lld\n", pairs, extra);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
