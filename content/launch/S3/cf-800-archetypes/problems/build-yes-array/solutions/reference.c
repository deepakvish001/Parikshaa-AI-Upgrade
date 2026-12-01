#include <stdio.h>

/* 1, 2, ..., n-1 and s - (1 + ... + (n-1)); possible when s >= n(n+1)/2. */
static char out[4 << 20];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int len = 0;
    while (t--) {
        long long n, s;
        if (scanf("%lld %lld", &n, &s) != 2) return 0;
        long long need = n * (n + 1) / 2;
        if (s < need) {
            len += sprintf(out + len, "-1\n");
        } else {
            for (long long v = 1; v < n; v++) len += sprintf(out + len, "%lld ", v);
            len += sprintf(out + len, "%lld\n", s - (need - n));
        }
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
