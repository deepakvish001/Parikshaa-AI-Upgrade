#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
#define TOP 2000001
static long long fact[TOP], inv_fact[TOP];

void build(void) {
    fact[0] = 1;
    for (int i = 1; i < TOP; i++) fact[i] = fact[i - 1] * i % MOD;
    long long base = fact[TOP - 1], out = 1;
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) out = out * base % MOD;
    inv_fact[TOP - 1] = out;
    for (int i = TOP - 1; i > 0; i--) inv_fact[i - 1] = inv_fact[i] * i % MOD;
}

long long total_joy(int n, int k, int m) {
    int top = n + k - 1, take = k + m - 1;
    if (take > top) return 0;
    return fact[top] * inv_fact[take] % MOD * inv_fact[top - take] % MOD;
}

int main(void) {
    build();
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k, m;
        if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
        printf("%lld\n", total_joy(n, k, m));
    }
    return 0;
}
