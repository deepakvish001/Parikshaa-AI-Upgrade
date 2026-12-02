#include <stdio.h>
#include <stdlib.h>

static long long gcd_ll(long long x, long long y) {
    while (y != 0) {
        long long t = x % y;
        x = y;
        y = t;
    }
    return x;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = calloc(n + 2, sizeof(long long));
    long long *pre = calloc(n + 2, sizeof(long long));
    long long *suf = calloc(n + 2, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    /* pre[i] = gcd(a[1..i]), suf[i] = gcd(a[i..n]); the empty gcd is 0. */
    for (int i = 1; i <= n; i++) pre[i] = gcd_ll(pre[i - 1], a[i]);
    for (int i = n; i >= 1; i--) suf[i] = gcd_ll(suf[i + 1], a[i]);
    char *buf = malloc((size_t)n * 12 + 64);
    size_t len = 0;
    int bestI = 0;
    long long bestG = 0;
    for (int i = 1; i <= n; i++) {
        long long g = gcd_ll(pre[i - 1], suf[i + 1]);
        len += sprintf(buf + len, i > 1 ? " %lld" : "%lld", g);
        if (g > bestG) {
            bestG = g;
            bestI = i;
        }
    }
    len += sprintf(buf + len, "\n%d %lld\n", bestI, bestG);
    fwrite(buf, 1, len, stdout);
    free(buf);
    free(a);
    free(pre);
    free(suf);
    return 0;
}
