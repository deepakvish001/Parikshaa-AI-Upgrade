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

static int next_int(void) {
    int c = rd();
    while (c < '0' || c > '9') c = rd();
    int r = 0;
    while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = rd(); }
    return r;
}

int main(void) {
    int t = next_int();
    char *out = malloc((size_t)t * 4 + 16);
    size_t olen = 0;
    while (t--) {
        int n = next_int();
        /* Each kind (even, odd) keeps its order forever, so both must already be sorted. */
        int last_even = 0, last_odd = 0, ok = 1;
        for (int i = 0; i < n; i++) {
            int x = next_int();
            if (x % 2 == 0) {
                if (x < last_even) ok = 0;
                last_even = x;
            } else {
                if (x < last_odd) ok = 0;
                last_odd = x;
            }
        }
        const char *w = ok ? "YES\n" : "NO\n";
        size_t k = strlen(w);
        memcpy(out + olen, w, k);
        olen += k;
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
