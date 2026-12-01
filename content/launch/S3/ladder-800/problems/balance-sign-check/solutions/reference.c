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
    char *out = malloc((size_t)t * 8 + 16);
    size_t olen = 0;
    while (t--) {
        int n = (int)next_ll();
        long long m = next_ll(), r = next_ll();
        long long bal = 0;
        int lucky = 0;
        for (int i = 0; i < n; i++) {
            bal += next_ll();
            /* bal % m is negative in C for a negative bal, so add m and take % again. */
            long long rem = ((bal % m) + m) % m;
            if (rem == r) lucky++;
        }
        olen += (size_t)sprintf(out + olen, "%d\n", lucky);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
