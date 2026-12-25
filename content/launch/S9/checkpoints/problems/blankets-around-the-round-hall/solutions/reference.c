#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (b %= MOD; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

static long long fact[500005], inv_fact[500005];

static long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * inv_fact[b] % MOD * inv_fact[a - b] % MOD;
}

/* Question j has n[j] cots, m[j] colours and k[j] matching pairs. Write the answers into out. */
void count_colourings(int q, const int* n, const int* m, const int* k, long long* out) {
    int top = 0;
    for (int j = 0; j < q; j++)
        if (n[j] > top) top = n[j];
    fact[0] = 1;
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    inv_fact[top] = power(fact[top], MOD - 2);
    for (int i = top; i > 0; i--) inv_fact[i - 1] = inv_fact[i] * i % MOD;
    for (int j = 0; j < q; j++) {
        long long answer = 0;
        if (2LL * k[j] <= n[j]) {
            int left = n[j] - k[j];
            long long places = (choose(left, k[j]) + choose(left - 1, k[j] - 1)) % MOD;
            long long other = m[j] - 1;
            long long paint = (power(other, left) + (left % 2 == 0 ? other : MOD - other)) % MOD;
            answer = places * paint % MOD;
        }
        out[j] = answer;
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int* n = (int*)malloc(q * sizeof(int));
    int* m = (int*)malloc(q * sizeof(int));
    int* k = (int*)malloc(q * sizeof(int));
    long long* out = (long long*)malloc(q * sizeof(long long));
    for (int j = 0; j < q; j++) scanf("%d %d %d", &n[j], &m[j], &k[j]);
    count_colourings(q, n, m, k, out);
    for (int j = 0; j < q; j++) printf("%lld\n", out[j]);
    return 0;
}
