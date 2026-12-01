#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    /* the sum of n is at most 10^5: each value has at most 6 digits plus a space */
    char *out = malloc(16 * 100000 + 16 * (size_t)t + 16);
    size_t len = 0;
    for (int c = 0; c < t; c++) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        if (k > n * (n - 1) / 2) {
            len += (size_t)sprintf(out + len, "-1\n");
            continue;
        }
        long long m = n, rest = k;
        int first = 1;
        while (m > 0 && rest >= m - 1) {
            rest -= m - 1;
            len += (size_t)sprintf(out + len, first ? "%lld" : " %lld", m);
            first = 0;
            m--;
        }
        if (m > 0) {
            len += (size_t)sprintf(out + len, first ? "%lld" : " %lld", rest + 1);
            for (long long v = 1; v <= m; v++)
                if (v != rest + 1) len += (size_t)sprintf(out + len, " %lld", v);
        }
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
