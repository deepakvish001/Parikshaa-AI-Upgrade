#include <stdio.h>
#include <stdlib.h>

/* Raise each slab only as much as needed; the totals need long long. */
static char ibuf[1 << 16];
static int ilen = 0, ipos = 0;

static int read_byte(void) {
    if (ipos == ilen) {
        ilen = (int)fread(ibuf, 1, sizeof(ibuf), stdin);
        ipos = 0;
        if (ilen <= 0) return -1;
    }
    return ibuf[ipos++];
}

static long long read_ll(void) {
    int c = read_byte();
    while (c != -1 && (c < '0' || c > '9')) c = read_byte();
    long long r = 0;
    while (c >= '0' && c <= '9') {
        r = r * 10 + (c - '0');
        c = read_byte();
    }
    return r;
}

int main(void) {
    int t = (int)read_ll();
    char *out = malloc((size_t)t * 44 + 16);
    size_t olen = 0;
    while (t--) {
        int n = (int)read_ll();
        long long flat = read_ll();
        long long step = flat;
        long long cost_flat = 0, cost_step = 0;
        for (int i = 1; i < n; i++) {
            long long h = read_ll();
            if (h > flat) flat = h;
            step = (h > step + 1) ? h : step + 1;
            cost_flat += flat - h;
            cost_step += step - h;
        }
        olen += (size_t)sprintf(out + olen, "%lld %lld\n", cost_flat, cost_step);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
