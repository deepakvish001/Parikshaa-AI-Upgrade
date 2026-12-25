#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

/* Return the number of turned away buyers, added over all queues, mod MOD. */
long long turned_away(long long n, long long m, long long f) {
    long long last = m - f - 1;
    if (last < 0) return 0;
    long long len = n + m;
    long long top = last < n ? last : n;
    long long* inv = (long long*)malloc((top + 2) * sizeof(long long));
    inv[0] = 0;
    inv[1] = 1;
    for (long long i = 2; i <= top; i++) inv[i] = MOD - (MOD / i) * inv[MOD % i] % MOD;
    long long term = 1, total = 0;
    for (long long j = 0; j <= top; j++) {
        if (j) term = term * (len - j + 1) % MOD * inv[j] % MOD;
        total = (total + term) % MOD;
    }
    free(inv);
    return (total + term * (last - top)) % MOD;
}

int main(void) {
    long long n, m, f;
    if (scanf("%lld %lld %lld", &n, &m, &f) != 3) return 0;
    printf("%lld\n", turned_away(n, m, f));
    return 0;
}
