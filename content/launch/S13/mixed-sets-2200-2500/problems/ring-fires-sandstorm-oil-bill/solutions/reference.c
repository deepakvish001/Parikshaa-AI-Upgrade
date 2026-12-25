#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static long long inv[5002], harmonic[5002];

/* fires strictly between the two, on the side with distance d */
static long long inside(int n, int d) {
    return ((d - 1) * (inv[d + 1] - 2 * inv[n]) + 2 * (harmonic[n] - harmonic[n - d + 1])) % MOD;
}

/* a[0..n-1] is the oil of the fires around the ring. Returns the expected sum modulo MOD. */
long long expected_report(int n, const long long* a) {
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = (MOD - MOD / i) * inv[MOD % i] % MOD;
    for (int i = 1; i <= n; i++) harmonic[i] = (harmonic[i - 1] + inv[i]) % MOD;
    long long alone = (1 + 2 * (harmonic[n] - 1) - (n - 1) * inv[n]) % MOD, squares = 0;
    for (int i = 0; i < n; i++) squares += a[i] * a[i];
    long long answer = alone * (squares % MOD) % MOD;
    for (int d = 1; d < n; d++) {
        long long together = (2 * (inv[d + 1] + inv[n - d + 1] - inv[n]) + inside(n, d) + inside(n, n - d)) % MOD;
        long long products = 0;
        for (int j = 0; j + d < n; j++) products += a[j] * a[j + d];
        answer = (answer + 2 * together * (products % MOD)) % MOD;
    }
    return (answer + MOD) % MOD;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", expected_report(n, a));
    free(a);
    return 0;
}
