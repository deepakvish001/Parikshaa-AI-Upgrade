#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long biggest_sum(int n, int k) {
    const long long M = 1000000007;
    int size = n + k + 1;
    long long* fact = (long long*)malloc(size * sizeof(long long));
    long long* inv = (long long*)malloc(size * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
    long long b = fact[size - 1], e = M - 2, r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    inv[size - 1] = r;
    for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    long long total = 0;
    for (int v = 1; v <= n; v++) {
        int last = n / v < k ? n / v : k;
        for (int j = 1; j <= last; j++) {
            int left = n - j * v;
            long long pick = fact[k] * inv[j] % M * inv[k - j] % M;
            long long ways = fact[left + k - 1] * inv[left] % M * inv[k - 1] % M;
            long long term = pick * ways % M;
            total = (total + (j % 2 ? term : M - term)) % M;
        }
    }
    free(fact);
    free(inv);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    printf("%lld\n", biggest_sum(n, k));
    return 0;
}
