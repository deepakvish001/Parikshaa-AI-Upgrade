#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* p[i] is a percent, parent[i] the parent of station i (i = 2..n). Returns the variance mod 998244353. */
long long piece_variance(int n, const int* p, const int* parent) {
    const long long M = 998244353;
    long long inv = 1, base = 100, e = M - 2;
    while (e) {
        if (e & 1) inv = inv * base % M;
        base = base * base % M;
        e >>= 1;
    }
    long long* q = (long long*)calloc(n + 1, sizeof(long long));
    long long* near_sum = (long long*)calloc(n + 1, sizeof(long long));
    long long* square = (long long*)calloc(n + 1, sizeof(long long));
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        q[i] = p[i] * inv % M;
        total = (total + q[i] * ((1 - q[i] + M) % M)) % M;
    }
    for (int v = 2; v <= n; v++) {
        int u = parent[v];
        long long both = q[u] * q[v] % M;
        long long own = both * ((1 - both + M) % M) % M;
        long long cross = 2 * both % M * ((2 - q[u] - q[v] + 2 * M) % M) % M;
        total = (total + own - cross + M) % M;
        near_sum[u] = (near_sum[u] + q[v]) % M;
        near_sum[v] = (near_sum[v] + q[u]) % M;
        square[u] = (square[u] + q[v] * q[v]) % M;
        square[v] = (square[v] + q[u] * q[u]) % M;
    }
    for (int i = 1; i <= n; i++) {
        long long w = q[i] * ((1 - q[i] + M) % M) % M;
        total = (total + w * ((near_sum[i] * near_sum[i] - square[i] + M) % M)) % M;
    }
    free(q);
    free(near_sum);
    free(square);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &p[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    printf("%lld\n", piece_variance(n, p, parent));
    free(p);
    free(parent);
    return 0;
}
