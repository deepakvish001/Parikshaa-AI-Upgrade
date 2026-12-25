#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}
long long expected_bonus(int n, int k, const int* a) {
    static long long f[100001], g[100001], before[100001];
    long long hundred = power(100, MOD - 2);
    long long chance[101], inverse[101];
    for (int x = 0; x <= 100; x++) {
        chance[x] = x * hundred % MOD;
        inverse[x] = power(chance[x], MOD - 2);
    }
    long long window = 1, answer = 0;
    int zeros = 0;
    for (int i = 1; i <= n; i++) {
        if (a[i - 1]) window = window * chance[a[i - 1]] % MOD;
        else zeros++;
        if (i > k) {
            if (a[i - k - 1]) window = window * inverse[a[i - k - 1]] % MOD;
            else zeros--;
        }
        if (i >= k && !zeros) {
            int j = i - k;
            long long taken = j ? (1 - chance[a[j - 1]] + MOD) % MOD : 1;
            f[i] = window * ((f[j] + taken) % MOD) % MOD;
            g[i] = window * ((g[j] + f[j] + (j ? taken * before[j - 1] % MOD : 0)) % MOD) % MOD;
        }
        before[i] = (before[i - 1] + f[i]) % MOD;
        answer = (answer + f[i] + 2 * g[i]) % MOD;
    }
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    static int a[100000];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", expected_bonus(n, k, a));
    return 0;
}
