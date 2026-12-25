#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
long long fact[200005], inv[200005];

long long power(long long b, long long e) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * b % MOD;
        b = b * b % MOD;
        e >>= 1;
    }
    return r;
}

long long ways(int r, int c, int x, int y) {
    if (x < r || y < c) return 0;
    int down = x - r, right = y - c;
    return fact[down + right] * inv[down] % MOD * inv[right] % MOD;
}

/* days holds r1 c1 r2 c2 for each day. Writes the number of routes of day j into answer[j]. */
void cart_routes(int h, int w, int q, const int* days, long long* answer) {
    int n = h + w;
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    long long total = ways(1, 1, h, w);
    for (int j = 0; j < q; j++) {
        int r1 = days[4 * j], c1 = days[4 * j + 1], r2 = days[4 * j + 2], c2 = days[4 * j + 3];
        long long via_a = ways(1, 1, r1, c1) * ways(r1, c1, h, w) % MOD;
        long long result = (total - via_a + MOD) % MOD;
        if (r1 != r2 || c1 != c2) {
            long long via_b = ways(1, 1, r2, c2) * ways(r2, c2, h, w) % MOD;
            long long ab = ways(1, 1, r1, c1) * ways(r1, c1, r2, c2) % MOD * ways(r2, c2, h, w) % MOD;
            long long ba = ways(1, 1, r2, c2) * ways(r2, c2, r1, c1) % MOD * ways(r1, c1, h, w) % MOD;
            result = (result - via_b + MOD + ab + ba) % MOD;
        }
        answer[j] = result;
    }
}

int main(void) {
    int h, w, q;
    if (scanf("%d %d %d", &h, &w, &q) != 3) return 0;
    int* days = (int*)malloc(4 * q * sizeof(int));
    long long* answer = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < 4 * q; i++) scanf("%d", &days[i]);
    cart_routes(h, w, q, days, answer);
    for (int j = 0; j < q; j++) printf("%lld ", answer[j]);
    printf("\n");
    return 0;
}
