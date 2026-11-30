#include <stdio.h>
#include <stdlib.h>

/* Sort B once, then for each budget t and each venue cost a count the b <= t - a with a
   hand-written upper bound. Costs reach 2 * 10^9 and budgets 4 * 10^9: long long everywhere.
   The comparator compares, it never subtracts: x - y could overflow. The input (up to about
   1 MB) is read in 1 fread and parsed by hand, which is much faster than scanf. */
#define MAXN 100000
static long long A[MAXN], B[MAXN];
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
    return (x > y) - (x < y);
}

static int upper_bound(int m, long long key) {
    int lo = 0, hi = m;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (B[mid] <= key) lo = mid + 1;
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
    int n = (int)next_num(), m = (int)next_num(), q = (int)next_num();
    for (int i = 0; i < n; i++) A[i] = next_num();
    for (int j = 0; j < m; j++) B[j] = next_num();
    qsort(B, m, sizeof(long long), asc);
    qsort(A, n, sizeof(long long), asc); /* not needed for the answer: it makes the searches faster */
    char *out = malloc((size_t)q * 24 + 1);
    int olen = 0;
    for (int k = 0; k < q; k++) {
        long long t = next_num(), total = 0;
        for (int i = 0; i < n; i++) total += upper_bound(m, t - A[i]);
        olen += sprintf(out + olen, "%lld\n", total);
    }
    fputs(out, stdout);
    return 0;
}
