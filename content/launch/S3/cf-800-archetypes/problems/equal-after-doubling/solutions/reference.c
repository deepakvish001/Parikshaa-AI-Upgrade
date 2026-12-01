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

static int odd[50005], ex[50005];

int main(void) {
    int t = next_int();
    char *out = malloc((size_t)t * 24 + 16);
    size_t olen = 0;
    while (t--) {
        int n = next_int();
        for (int i = 0; i < n; i++) {
            int x = next_int(), e = 0;
            while (x % 2 == 0) { x /= 2; e++; }
            odd[i] = x; ex[i] = e;
        }
        int same = 1, top = 0;
        for (int i = 0; i < n; i++) {
            if (odd[i] != odd[0]) same = 0;
            if (ex[i] > top) top = ex[i];
        }
        long long moves = 0;
        for (int i = 0; i < n; i++) moves += top - ex[i];
        if (same) olen += sprintf(out + olen, "%lld\n", moves);
        else olen += sprintf(out + olen, "-1\n");
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
