#include <stdio.h>
#include <stdlib.h>

/* The values never move; off (0..n-1) is how far the ticker has scrolled right. k is reduced
   with % n before it is added, and a negative remainder gets + n. Input read in 1 fread. */
#define MAXN 100000
static long long b[MAXN];
static char *buf;
static size_t pos, len;

static long long next_num(void) {
    while (pos < len && buf[pos] != '-' && (buf[pos] < '0' || buf[pos] > '9')) pos++;
    int neg = 0;
    if (pos < len && buf[pos] == '-') { neg = 1; pos++; }
    long long v = 0;
    while (pos < len && buf[pos] >= '0' && buf[pos] <= '9') v = v * 10 + (buf[pos++] - '0');
    return neg ? -v : v;
}

int main(void) {
    size_t cap = 1 << 16;
    buf = malloc(cap);
    size_t got;
    while ((got = fread(buf + len, 1, cap - len, stdin)) > 0) {
        len += got;
        if (len == cap) buf = realloc(buf, cap *= 2);
    }
    long long n = next_num(), q = next_num();
    for (long long i = 0; i < n; i++) b[i] = next_num();
    long long off = 0;
    char *out = malloc((size_t)q * 13 + 1);
    size_t olen = 0;
    for (long long k = 0; k < q; k++) {
        int t = (int)next_num();
        if (t == 1) {
            long long s = next_num();
            off = ((off + s % n) % n + n) % n;
        } else if (t == 2) {
            long long p = next_num(), v = next_num();
            b[(p - 1 - off + n) % n] = v;
        } else {
            long long p = next_num();
            olen += sprintf(out + olen, "%lld\n", b[(p - 1 - off + n) % n]);
        }
    }
    fwrite(out, 1, olen, stdout);
    return 0;
}
