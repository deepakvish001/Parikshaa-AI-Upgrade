#include <stdio.h>
#include <stdlib.h>

/* C has no heap type, so here are 2 small array MIN-heaps: busy keeps (end, room) pairs with
   the earliest end on top, and fr keeps free room numbers with the lowest on top. Meetings
   are sorted by (start, input number), so equal starts keep input order. */
static char buf[1 << 21];
static size_t pos, len;
static int S[50005], E[50005], ord_[50005], room[50005];
static int be[50005], br[50005], bs;  /* busy heap: end, room */
static int fr[50005], fs;             /* free heap: room */

static int next(void) {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return v;
}

static int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    if (S[x] != S[y]) return S[x] < S[y] ? -1 : 1;
    return x < y ? -1 : (x > y);
}

static void bswap(int i, int j) {
    int t = be[i]; be[i] = be[j]; be[j] = t;
    t = br[i]; br[i] = br[j]; br[j] = t;
}

static void bpush(int end, int r) {
    int i = bs++;
    be[i] = end;
    br[i] = r;
    while (i > 0 && be[(i - 1) / 2] > be[i]) { bswap(i, (i - 1) / 2); i = (i - 1) / 2; }
}

static void bpop(void) {
    bs--;
    be[0] = be[bs];
    br[0] = br[bs];
    int i = 0;
    for (;;) {
        int m = i, l = 2 * i + 1, r = l + 1;
        if (l < bs && be[l] < be[m]) m = l;
        if (r < bs && be[r] < be[m]) m = r;
        if (m == i) break;
        bswap(i, m);
        i = m;
    }
}

static void fpush(int r) {
    int i = fs++;
    fr[i] = r;
    while (i > 0 && fr[(i - 1) / 2] > fr[i]) {
        int t = fr[i]; fr[i] = fr[(i - 1) / 2]; fr[(i - 1) / 2] = t;
        i = (i - 1) / 2;
    }
}

static int fpop(void) {
    int top = fr[0];
    fr[0] = fr[--fs];
    int i = 0;
    for (;;) {
        int m = i, l = 2 * i + 1, r = l + 1;
        if (l < fs && fr[l] < fr[m]) m = l;
        if (r < fs && fr[r] < fr[m]) m = r;
        if (m == i) break;
        int t = fr[i]; fr[i] = fr[m]; fr[m] = t;
        i = m;
    }
    return top;
}

int main(void) {
    len = fread(buf, 1, sizeof(buf), stdin);
    int n = next();
    for (int i = 0; i < n; i++) {
        S[i] = next();
        E[i] = next();
        ord_[i] = i;
    }
    qsort(ord_, n, sizeof(int), cmp);
    int opened = 0;
    for (int k = 0; k < n; k++) {
        int i = ord_[k];
        while (bs > 0 && be[0] <= S[i]) {
            fpush(br[0]);
            bpop();
        }
        int r = fs > 0 ? fpop() : ++opened;
        room[i] = r;
        bpush(E[i], r);
    }
    char *out = malloc((size_t)n * 7 + 16);
    size_t olen = sprintf(out, "%d\n", opened);
    for (int i = 0; i < n; i++) olen += sprintf(out + olen, i ? " %d" : "%d", room[i]);
    out[olen++] = '\n';
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
