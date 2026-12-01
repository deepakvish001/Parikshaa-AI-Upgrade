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
    while (c != '-' && (c < '0' || c > '9')) c = rd();
    int neg = 0;
    if (c == '-') { neg = 1; c = rd(); }
    long long r = 0;
    while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = rd(); }
    return neg ? -r : r;
}

int main(void) {
    int t = (int)next_ll();
    char *out = malloc((size_t)t * 24 + 16);
    size_t olen = 0;
    while (t--) {
        int n = (int)next_ll();
        /* Only the 2 smallest and the 2 largest values matter: no sort needed. */
        long long lo1 = 0, lo2 = 0, hi1 = 0, hi2 = 0;
        for (int i = 0; i < n; i++) {
            long long x = next_ll();
            if (i == 0) { lo1 = hi1 = x; continue; }
            if (i == 1) {
                if (x < lo1) { lo2 = lo1; lo1 = x; } else lo2 = x;
                if (x > hi1) { hi2 = hi1; hi1 = x; } else hi2 = x;
                continue;
            }
            if (x < lo1) { lo2 = lo1; lo1 = x; } else if (x < lo2) lo2 = x;
            if (x > hi1) { hi2 = hi1; hi1 = x; } else if (x > hi2) hi2 = x;
        }
        long long best = 0;
        if (n > 2) {
            long long drop_min = hi1 - lo2, drop_max = hi2 - lo1;
            best = drop_min < drop_max ? drop_min : drop_max;
        }
        olen += sprintf(out + olen, "%lld\n", best);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
