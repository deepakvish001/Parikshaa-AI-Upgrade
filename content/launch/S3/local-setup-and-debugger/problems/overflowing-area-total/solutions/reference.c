#include <stdio.h>
#include <stdlib.h>

/* Areas reach 10^18 and totals 4 * 10^18, so every number is long long, and the sides too:
   then w * h is a 64-bit product. The input (under 1 MB) is read in 1 fread and parsed by hand. */
#define MAXN 100000
static long long pre[MAXN + 1], areas[MAXN];
static char *buf;
static size_t pos, len;

static long long next_num(void) {
    while (pos < len && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    long long v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return v;
}

static int asc(const void *p, const void *q) {
    long long x = *(const long long *)p, y = *(const long long *)q;
    return (x > y) - (x < y); /* never x - y: that can overflow */
}

static int lower_bound(int n, long long key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (areas[mid] < key) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main(void) {
    size_t cap = 1 << 16;
    buf = malloc(cap);
    size_t got;
    while ((got = fread(buf + len, 1, cap - len, stdin)) > 0) {
        len += got;
        if (len == cap) buf = realloc(buf, cap *= 2);
    }
    int n = (int)next_num(), q = (int)next_num();
    for (int i = 1; i <= n; i++) {
        long long w = next_num(), h = next_num();
        areas[i - 1] = w * h;
        pre[i] = pre[i - 1] + areas[i - 1];
    }
    qsort(areas, n, sizeof(long long), asc);
    char *out = malloc((size_t)q * 21 + 1);
    size_t olen = 0;
    for (int k = 0; k < q; k++) {
        int type = (int)next_num();
        long long ans;
        if (type == 1) {
            int l = (int)next_num(), r = (int)next_num();
            ans = pre[r] - pre[l - 1];
        } else {
            long long A = next_num();
            ans = n - lower_bound(n, A);
        }
        olen += sprintf(out + olen, "%lld\n", ans);
    }
    fwrite(out, 1, olen, stdout);
    return 0;
}
