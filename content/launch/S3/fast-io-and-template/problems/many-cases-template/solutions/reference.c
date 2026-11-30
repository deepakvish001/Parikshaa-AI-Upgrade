#include <stdio.h>
#include <stdlib.h>

/* The contest template in C: read the whole input with fread, parse numbers by hand, loop over the
   t garlands, and write every answer into 1 output buffer. Flower j of kind x adds k * j - s,
   where k earlier flowers of kind x stand at positions adding up to s. cnt and pos are made once;
   after a garland we clear only the kinds it used. The answer reaches about 1.3 * 10^15. */
#define MAXC 1000000
static long long cnt[MAXC + 1], pos[MAXC + 1];
static int c[200001];
static char *buf;
static size_t len, at;

static int next_int(void) {
    while (at < len && (buf[at] < '0' || buf[at] > '9')) at++;
    int v = 0;
    while (at < len && buf[at] >= '0' && buf[at] <= '9') v = v * 10 + (buf[at++] - '0');
    return v;
}

int main(void) {
    size_t cap = 1 << 20, got;
    buf = malloc(cap);
    while ((got = fread(buf + len, 1, cap - len, stdin)) > 0) {
        len += got;
        if (len == cap) buf = realloc(buf, cap *= 2);
    }
    int t = next_int();
    char *out = malloc((size_t)t * 21 + 16);
    size_t olen = 0;
    while (t--) {
        int n = next_int();
        long long ans = 0;
        for (int j = 1; j <= n; j++) {
            int x = c[j] = next_int();
            ans += cnt[x] * j - pos[x];
            cnt[x]++;
            pos[x] += j;
        }
        for (int j = 1; j <= n; j++) cnt[c[j]] = pos[c[j]] = 0;
        olen += (size_t)sprintf(out + olen, "%lld\n", ans);
    }
    fwrite(out, 1, olen, stdout);
    return 0;
}
