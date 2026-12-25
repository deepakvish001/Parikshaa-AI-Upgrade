#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Return the sum of the squared scores over all samples, modulo 1000000007. */
long long total_score(int n, int k, int* s) {
    static long long fact[100005], inv[100005], rec[100005], choose[100005], many[100005];
    static int kinds[100005];
    fact[0] = fact[1] = inv[0] = inv[1] = rec[1] = 1;
    for (int i = 2; i <= n; i++) {
        rec[i] = MOD - (MOD / i) * rec[MOD % i] % MOD;
        fact[i] = fact[i - 1] * i % MOD;
        inv[i] = inv[i - 1] * rec[i] % MOD;
    }
    for (int m = k; m <= n; m++) choose[m] = fact[m] * inv[k] % MOD * inv[m - k] % MOD;
    qsort(s, n, sizeof(int), by_value);
    for (int i = 0, j = 0; i < n; i = j) {
        while (j < n && s[j] == s[i]) j++;
        many[j - i]++;
    }
    int size = 0;
    for (int c = 1; c <= n; c++)
        if (many[c]) kinds[size++] = c;
    long long every = choose[n], total = 0;
    for (int x = 0; x < size; x++) {
        int f = kinds[x];
        total = (total + many[f] * ((every - choose[n - f] + MOD) % MOD)) % MOD;
        for (int y = 0; y < size; y++) {
            int g = kinds[y];
            long long pairs = many[f] * many[g] - (f == g ? many[f] : 0);
            if (pairs == 0 || f + g > n) continue;
            long long both = (every - choose[n - f] - choose[n - g] + choose[n - f - g] + 2 * MOD) % MOD;
            total = (total + pairs % MOD * both) % MOD;
        }
    }
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* s = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &s[i]);
    printf("%lld\n", total_score(n, k, s));
    free(s);
    return 0;
}
