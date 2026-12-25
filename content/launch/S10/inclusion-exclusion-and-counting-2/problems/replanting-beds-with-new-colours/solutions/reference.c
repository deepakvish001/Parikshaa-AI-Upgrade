#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

long long count_replantings(int n, const int* old, const int* pots) {
    static long long fact[3005], inverse[3005], forced[3005], product[3005];
    static int beds[3005], have[3005];
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[n];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[n] = result;
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    for (int i = 0; i < n; i++) {
        beds[old[i]]++;
        have[pots[i]]++;
    }
    forced[0] = 1;
    int size = 1;
    for (int colour = 1; colour <= n; colour++) {
        int a = beds[colour], b = have[colour];
        if (!a || !b) continue;
        int d = a < b ? a : b;
        memset(product, 0, (size + d) * sizeof(long long));
        for (int j = 0; j <= d; j++) {
            long long rook = fact[a] * inverse[a - j] % MOD * fact[b] % MOD * inverse[b - j] % MOD * inverse[j] % MOD;
            for (int i = 0; i < size; i++) product[i + j] = (product[i + j] + rook * forced[i]) % MOD;
        }
        size += d;
        memcpy(forced, product, size * sizeof(long long));
    }
    long long total = 0;
    for (int j = 0; j < size; j++) {
        long long term = forced[j] * fact[n - j] % MOD;
        total = (total + (j % 2 == 0 ? term : MOD - term)) % MOD;
    }
    for (int i = 0; i <= n; i++) total = total * inverse[have[i]] % MOD;
    return total;
}

int main(void) {
    static int old[3005], pots[3005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &old[i]);
    for (int i = 0; i < n; i++) scanf("%d", &pots[i]);
    printf("%lld\n", count_replantings(n, old, pots));
    return 0;
}
