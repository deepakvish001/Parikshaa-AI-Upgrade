#include <stdio.h>
#include <stdlib.h>

/* Money in paise, as long long: exact integers. The input (under 1 MB) is read in 1 fread and
   parsed by hand, so no text is ever turned into a double. */
#define MAXN 100000
static long long pre[MAXN + 1], sorted_bal[MAXN];
static char *buf;
static size_t pos, len;

static void skip(void) {
    while (pos < len && (buf[pos] == ' ' || buf[pos] == '\n' || buf[pos] == '\r' || buf[pos] == '\t')) pos++;
}

static long long next_int(void) {
    skip();
    long long v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return v;
}

static long long next_paise(void) {
    skip();
    int neg = 0;
    if (pos < len && buf[pos] == '-') { neg = 1; pos++; }
    long long v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    int digits = 0;
    if (pos < len && buf[pos] == '.') {
        pos++;
        while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') { v = v * 10 + (buf[pos++] - '0'); digits++; }
    }
    while (digits < 2) { v *= 10; digits++; }
    return neg ? -v : v;
}

static int asc(const void *p, const void *q) {
    long long x = *(const long long *)p, y = *(const long long *)q;
    return (x > y) - (x < y);
}

static int lower_bound(int n, long long key) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (sorted_bal[mid] < key) lo = mid + 1;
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
    int n = (int)next_int(), q = (int)next_int();
    for (int i = 1; i <= n; i++) {
        pre[i] = pre[i - 1] + next_paise();
        sorted_bal[i - 1] = pre[i];
    }
    qsort(sorted_bal, n, sizeof(long long), asc);
    char *out = malloc((size_t)q * 24 + 1);
    size_t olen = 0;
    for (int k = 0; k < q; k++) {
        int type = (int)next_int();
        if (type == 1) {
            int l = (int)next_int(), r = (int)next_int();
            long long p = pre[r] - pre[l - 1];
            long long a = p < 0 ? -p : p;
            olen += sprintf(out + olen, "%s%lld.%02lld\n", p < 0 ? "-" : "", a / 100, a % 100);
        } else {
            long long x = next_paise();
            olen += sprintf(out + olen, "%d\n", lower_bound(n, x + 1) - lower_bound(n, x));
        }
    }
    fwrite(out, 1, olen, stdout);
    return 0;
}
