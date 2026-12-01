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

static int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

static int h[200005];

int main(void) {
    int t = next_int();
    char *out = malloc((size_t)t * 8 + 16);
    size_t olen = 0;
    while (t--) {
        int n = next_int(), m = 2 * n;
        for (int i = 0; i < m; i++) h[i] = next_int();
        qsort(h, m, sizeof h[0], cmp);
        int best = 0;
        /* Pair neighbours in sorted order: (h[0], h[1]), (h[2], h[3]), ... */
        for (int i = 0; i < m; i += 2)
            if (h[i + 1] - h[i] > best) best = h[i + 1] - h[i];
        olen += sprintf(out + olen, "%d\n", best);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
