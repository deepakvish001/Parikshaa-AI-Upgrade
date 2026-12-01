#include <stdio.h>
#include <stdlib.h>

static char isPrime[1000001];
static int cnt[1000001];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int *ns = malloc(sizeof(int) * q);
    int m = 1;
    for (int i = 0; i < q; i++) {
        scanf("%d", &ns[i]);
        if (ns[i] > m) m = ns[i];
    }
    /* isPrime[x] is 1 when x is prime. 0 and 1 are not prime. */
    for (int x = 2; x <= m; x++) isPrime[x] = 1;
    for (long long p = 2; p * p <= m; p++) {
        if (isPrime[p]) {
            /* Start at p * p (64-bit): the smaller multiples were crossed by smaller primes. */
            for (long long j = p * p; j <= m; j += p) isPrime[j] = 0;
        }
    }
    /* cnt[x] = how many primes are in 1..x. */
    for (int x = 1; x <= m; x++) cnt[x] = cnt[x - 1] + isPrime[x];
    char *buf = malloc((size_t)q * 8 + 16);
    size_t len = 0;
    for (int i = 0; i < q; i++) len += sprintf(buf + len, "%d\n", cnt[ns[i]]);
    fwrite(buf, 1, len, stdout);
    free(buf);
    free(ns);
    return 0;
}
