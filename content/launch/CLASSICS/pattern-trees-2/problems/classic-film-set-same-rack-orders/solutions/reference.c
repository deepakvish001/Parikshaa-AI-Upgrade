#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* order lists the scene numbers as filmed. Return the count of other orders, mod 1000000007. */
long long other_orders(int n, const int* order) {
    const long long mod = 1000000007;
    long long* fact = (long long*)calloc(n + 1, sizeof(long long));
    long long* inv = (long long*)calloc(n + 1, sizeof(long long));
    long long* ways = (long long*)calloc(n + 2, sizeof(long long));
    int* at = (int*)calloc(n + 2, sizeof(int));
    int* before = (int*)calloc(n + 2, sizeof(int));
    int* after = (int*)calloc(n + 2, sizeof(int));
    int* below = (int*)calloc(n + 2, sizeof(int));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], result = 1;
    for (long long e = mod - 2; e > 0; e >>= 1) {
        if (e & 1) result = result * base % mod;
        base = base * base % mod;
    }
    inv[n] = result;
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % mod;
    for (int k = 0; k < n + 2; k++) ways[k] = 1;
    for (int i = 0; i < n; i++) at[order[i]] = i + 1;
    for (int k = 1; k <= n; k++) {
        before[k] = k - 1;
        after[k] = k + 1;
    }
    for (int i = n - 1; i > 0; i--) {
        int k = order[i];
        int a = before[k], b = after[k];
        int p = at[a] > at[b] ? a : b;
        after[a] = b;
        before[b] = a;
        int s = below[p], t = below[k] + 1;
        ways[p] = ways[p] * ways[k] % mod * (fact[s + t] * inv[s] % mod * inv[t] % mod) % mod;
        below[p] = s + t;
    }
    long long answer = (ways[order[0]] - 1 + mod) % mod;
    free(fact);
    free(inv);
    free(ways);
    free(at);
    free(before);
    free(after);
    free(below);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* order = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &order[i]);
    printf("%lld\n", other_orders(n, order));
    free(order);
    return 0;
}
