#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long fact[30005], inv[30005];

long long power(long long b, long long e) {
    long long out = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) out = out * b % MOD;
    return out;
}

long long choose(int a, int b) {
    if (b < 0 || b > a) return 0;
    return fact[a] * inv[b] % MOD * inv[a - b] % MOD;
}

static int up(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

long long total_bright(int n, int k, int* l, int* r) {
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;
    inv[n] = power(fact[n], MOD - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;
    qsort(l, n, sizeof(int), up);
    qsort(r, n, sizeof(int), up);
    long long total = 0;
    int burning = 0, last = 0, s = 0, e = 0;
    while (e < n) {
        int is_start = s < n && l[s] < r[e];
        int at = is_start ? l[s++] : r[e++];
        long long ways = (choose(n, k) - choose(n - burning, k) - burning * choose(n - burning, k - 1)) % MOD;
        ways = (ways + MOD) % MOD;
        total = (total + (long long)(at - last) * ways) % MOD;
        burning += is_start ? 1 : -1;
        last = at;
    }
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* l = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &l[i], &r[i]);
    printf("%lld\n", total_bright(n, k, l, r));
    return 0;
}
