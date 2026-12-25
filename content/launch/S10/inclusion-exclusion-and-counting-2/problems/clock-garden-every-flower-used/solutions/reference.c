#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long power(long long base, long long e) {
    long long result = 1;
    for (; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    return result;
}

long long count_gardens(long long n, int k) {
    static long long inverse[100001];
    inverse[1] = 1;
    for (int i = 2; i <= k; i++) inverse[i] = MOD - (MOD / i) * inverse[MOD % i] % MOD;
    long long sign = n % 2 == 0 ? 1 : MOD - 1;
    long long choose = 1, total = 0;
    for (int c = 0; c <= k; c++) {
        long long base = (c - 1 + MOD) % MOD;
        long long ways = (power(base, n) + sign * base) % MOD;
        long long term = choose * ways % MOD;
        total = (total + ((k - c) % 2 == 0 ? term : MOD - term)) % MOD;
        if (c < k) choose = choose * (k - c) % MOD * inverse[c + 1] % MOD;
    }
    return total;
}

int main(void) {
    long long n;
    int k;
    if (scanf("%lld %d", &n, &k) != 2) return 0;
    printf("%lld\n", count_gardens(n, k));
    return 0;
}
