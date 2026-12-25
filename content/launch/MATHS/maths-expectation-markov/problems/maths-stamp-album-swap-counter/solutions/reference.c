#include <stdio.h>
#include <stdlib.h>
#include <string.h>

// n designs, d spares buy one swap, h designs and r spares held now. Return the answer mod 998244353.
long long expected_packets(int n, int d, int h, int r) {
    const long long MOD = 998244353;
    if (h + r / d >= n) return 0;
    long long inv = 1, base = n, e = MOD - 2;
    while (e > 0) {
        if (e & 1) inv = inv * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    int most = d * n + 2;
    long long* cur = calloc(most, sizeof(long long));
    long long* nxt = calloc(most, sizeof(long long));
    for (int i = n - 1; i >= h; i--) {
        int size = d * (n - i);
        long long spare = i * inv % MOD, fresh = (n - i) * inv % MOD;
        cur[size] = 0;
        for (int j = size - 1; j >= 0; j--) cur[j] = (1 + spare * cur[j + 1] + fresh * nxt[j]) % MOD;
        long long* t = nxt;
        nxt = cur;
        cur = t;
    }
    long long result = nxt[r];
    free(cur);
    free(nxt);
    return result;
}

int main(void) {
    int n, d, h, r;
    if (scanf("%d %d %d %d", &n, &d, &h, &r) != 4) return 0;
    printf("%lld\n", expected_packets(n, d, h, r));
    return 0;
}
