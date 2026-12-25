#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static long long power(long long base, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return r;
}

// a[0..n-1] are the chances in percent. Return the expected pulls mod 998244353.
long long expected_pulls(int n, const int* a) {
    long long hundredth = power(100, MOD - 2);
    long long alive = 1, total = 0;
    for (int i = 0; i < n - 1; i++) {
        total = (total + alive) % MOD;
        alive = alive * (100 - a[i]) % MOD * hundredth % MOD;
    }
    long long tail = 100 * power(a[n - 1], MOD - 2) % MOD;
    return (total + alive * tail) % MOD;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", expected_pulls(n, a));
    free(a);
    return 0;
}
