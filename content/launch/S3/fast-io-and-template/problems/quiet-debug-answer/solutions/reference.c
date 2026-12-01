#include <stdio.h>
#include <stdlib.h>

/* The balance reaches 10^13 in size, so it is long long. Debug, if you add it, goes to stderr. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *out = malloc((size_t)n * 22 + 64);
    size_t len = 0;
    long long bal = 0, best = 0;
    int bestDay = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        if (scanf("%lld", &x) != 1) return 0;
        bal += x;
        len += sprintf(out + len, "%lld\n", bal);
        if (bestDay == 0 || bal > best) {
            best = bal;
            bestDay = i;
        }
    }
    len += sprintf(out + len, "%lld %d\n", best, bestDay);
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
