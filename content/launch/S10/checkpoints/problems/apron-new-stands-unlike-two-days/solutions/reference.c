#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

/* y[i], z[i] are the stands of aircraft i on the last two days. Returns the count modulo MOD. */
long long today_plans(int n, const int* y, const int* z) {
    static long long fact[6005], inv[6005], ways[3005], merged[3005], part[3005];
    static int by_z[3005], seen[3005];
    fact[0] = inv[0] = inv[1] = 1;
    for (int i = 1; i <= 2 * n; i++) {
        fact[i] = fact[i - 1] * i % MOD;
        if (i > 1) inv[i] = (MOD - (MOD / i) * inv[MOD % i] % MOD) % MOD;
    }
    for (int i = 2; i <= 2 * n; i++) inv[i] = inv[i] * inv[i - 1] % MOD;
    for (int i = 0; i < n; i++) {
        by_z[z[i]] = i;
        seen[i] = 0;
    }
    ways[0] = 1;
    int degree = 0;
    for (int first = 0; first < n; first++) {
        int length = 0;
        for (int i = first; !seen[i]; i = by_z[y[i]]) {
            seen[i] = 1;
            length++;
        }
        if (length == 0) continue;
        part[0] = 1;
        part[1] = 1;
        for (int k = 1; k <= length && length > 1; k++) {
            long long a = fact[2 * length - k] * inv[k] % MOD * inv[2 * length - 2 * k] % MOD;
            long long b = fact[2 * length - k - 1] * inv[k - 1] % MOD * inv[2 * length - 2 * k] % MOD;
            part[k] = (a + b) % MOD;
        }
        for (int j = 0; j <= degree + length; j++) merged[j] = 0;
        for (int k = 0; k <= length; k++)
            for (int j = 0; j <= degree; j++) merged[j + k] = (merged[j + k] + part[k] * ways[j]) % MOD;
        degree += length;
        for (int j = 0; j <= degree; j++) ways[j] = merged[j];
    }
    long long total = 0;
    for (int k = 0; k <= n; k++) {
        long long term = ways[k] * fact[n - k] % MOD;
        total = (total + (k % 2 ? MOD - term : term)) % MOD;
    }
    return total;
}

int main(void) {
    static int y[3005], z[3005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &y[i]);
    for (int i = 0; i < n; i++) scanf("%d", &z[i]);
    printf("%lld\n", today_plans(n, y, z));
    return 0;
}
