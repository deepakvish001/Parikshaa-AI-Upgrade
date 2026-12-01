#include <stdio.h>
#include <stdlib.h>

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
    while (c != -1 && (c < '0' || c > '9')) c = rd();
    int r = 0;
    while (c >= '0' && c <= '9') { r = r * 10 + (c - '0'); c = rd(); }
    return r;
}

int main(void) {
    int t = next_int();
    char *out = malloc((size_t)t * 12 + 16);
    size_t olen = 0;
    for (int truck = 0; truck < t; truck++) {
        int n = next_int();
        long long total = 0;
        for (int i = 0; i < n; i++) total += next_int();
        olen += (size_t)sprintf(out + olen, truck > 0 ? " %lld" : "%lld", total);
    }
    out[olen++] = '\n';
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
