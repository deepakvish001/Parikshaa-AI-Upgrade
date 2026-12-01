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
    int *a = malloc(sizeof(int) * 200005);
    char *out = malloc((size_t)t * 12 + 16);
    size_t olen = 0;
    while (t--) {
        int n = next_int();
        int best = 2000000000;
        for (int i = 0; i < n; i++) {
            a[i] = next_int();
            if (a[i] < best) best = a[i];
        }
        int lo = 0, hi = 0, left = 0;
        for (int i = 0; i < n; i++) {
            if (a[i] != best) {
                if (left == 0 || a[i] < lo) lo = a[i];
                if (left == 0 || a[i] > hi) hi = a[i];
                left++;
            }
        }
        if (left > 0) olen += (size_t)sprintf(out + olen, "%d\n", hi - lo);
        else olen += (size_t)sprintf(out + olen, "-1\n");
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    free(a);
    return 0;
}
