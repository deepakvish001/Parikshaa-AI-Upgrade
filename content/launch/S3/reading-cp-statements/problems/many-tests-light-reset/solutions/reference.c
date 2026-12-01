#include <stdio.h>
#include <stdlib.h>

/* 1 count table for the whole input; after each bus only its own cells go back to 0. */
static int cnt[1000001];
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

static int read_int(void) {
    int c = read_byte();
    while (c != -1 && (c < '0' || c > '9')) c = read_byte();
    int r = 0;
    while (c >= '0' && c <= '9') {
        r = r * 10 + (c - '0');
        c = read_byte();
    }
    return r;
}

int main(void) {
    int t = read_int();
    int *vals = malloc(sizeof(int) * 200000);
    char *out = malloc((size_t)t * 20 + 16);
    size_t olen = 0;
    while (t--) {
        int n = read_int();
        int best_v = 0, best_c = 0;
        for (int i = 0; i < n; i++) {
            int x = read_int();
            vals[i] = x;
            cnt[x]++;
            int c = cnt[x];
            if (c > best_c || (c == best_c && x < best_v)) {
                best_v = x;
                best_c = c;
            }
        }
        olen += (size_t)sprintf(out + olen, "%d %d\n", best_v, best_c);
        for (int i = 0; i < n; i++) cnt[vals[i]] = 0;
    }
    fwrite(out, 1, olen, stdout);
    free(vals);
    free(out);
    return 0;
}
