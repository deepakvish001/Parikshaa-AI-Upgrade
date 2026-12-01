#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int total, low, roll; } Rec;

static int cmp(const void *a, const void *b) {
    const Rec *p = a, *q = b;
    if (p->total != q->total) return p->total > q->total ? -1 : 1;
    if (p->low != q->low) return p->low > q->low ? -1 : 1;
    return (p->roll > q->roll) - (p->roll < q->roll);
}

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
    Rec *recs = malloc(sizeof(Rec) * 200005);
    char *out = malloc((size_t)200005 * 11 + (size_t)t * 2 + 16);
    size_t olen = 0;
    while (t--) {
        int n = next_int();
        for (int i = 0; i < n; i++) {
            int r = next_int(), x = next_int(), y = next_int();
            recs[i].total = x + y;
            recs[i].low = x < y ? x : y;
            recs[i].roll = r;
        }
        qsort(recs, (size_t)n, sizeof(Rec), cmp);
        for (int i = 0; i < n; i++) {
            olen += (size_t)sprintf(out + olen, i ? " %d" : "%d", recs[i].roll);
        }
        out[olen++] = '\n';
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    free(recs);
    return 0;
}
