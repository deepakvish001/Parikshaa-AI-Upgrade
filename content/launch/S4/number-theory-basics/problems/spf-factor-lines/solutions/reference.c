#include <stdio.h>
#include <stdlib.h>

static int spf[1000001];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int *xs = malloc(sizeof(int) * q);
    int m = 1;
    for (int i = 0; i < q; i++) {
        scanf("%d", &xs[i]);
        if (xs[i] > m) m = xs[i];
    }
    /* spf[v] = the smallest prime factor of v. It starts as v itself, which is right for primes. */
    for (int v = 0; v <= m; v++) spf[v] = v;
    for (long long p = 2; p * p <= m; p++) {
        if (spf[p] == p) {
            for (long long j = p * p; j <= m; j += p) {
                if (spf[j] == j) spf[j] = (int)p;
            }
        }
    }
    /* A line has at most 7 primes (2 * 3 * 5 * 7 * 11 * 13 * 17 = 510510), under 64 chars. */
    char *buf = malloc((size_t)q * 64 + 16);
    size_t len = 0;
    for (int i = 0; i < q; i++) {
        int x = xs[i];
        if (x == 1) {
            len += sprintf(buf + len, "1\n");
            continue;
        }
        int first = 1;
        while (x > 1) {
            int p = spf[x], e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            len += sprintf(buf + len, first ? "%d^%d" : " %d^%d", p, e);
            first = 0;
        }
        buf[len++] = '\n';
    }
    fwrite(buf, 1, len, stdout);
    free(buf);
    free(xs);
    return 0;
}
