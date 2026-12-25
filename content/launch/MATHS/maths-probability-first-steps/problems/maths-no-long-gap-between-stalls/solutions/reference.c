#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353LL

long long power(long long b, long long e) {
    long long r = 1;
    b %= P;
    while (e > 0) {
        if (e & 1) r = r * b % P;
        b = b * b % P;
        e >>= 1;
    }
    return r;
}
/* Returns the chance that all k gaps are at most M, modulo P. */
long long no_long_gap(long long k, long long L, long long M) {
    long long* inv = (long long*)calloc(k + 2, sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= k; i++) inv[i] = (P - P / i) * inv[P % i] % P;
    long long share = power(L, P - 2);
    long long total = 0, ways = 1;
    for (long long j = 0; j <= k && j * M < L; j++) {
        long long term = ways * power((L - j * M) * share % P, k - 1) % P;
        total = (j % 2 == 0 ? total + term : total - term + P) % P;
        if (j < k) ways = ways * (k - j) % P * inv[j + 1] % P;
    }
    free(inv);
    return total;
}

int main(void) {
    long long k, L, M;
    if (scanf("%lld %lld %lld", &k, &L, &M) != 3) return 0;
    printf("%lld\n", no_long_gap(k, L, M));
    return 0;
}
