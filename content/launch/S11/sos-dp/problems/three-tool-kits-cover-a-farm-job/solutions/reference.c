#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void count_trios(int m, const int* a, int n, const int* r, int q, long long* out) {
    int size = 1 << m;
    int* inside = (int*)calloc(size, sizeof(int));
    long long* ways = (long long*)malloc(size * sizeof(long long));
    for (int i = 0; i < n; i++) inside[a[i]]++;
    for (int b = 0; b < m; b++)
        for (int v = 0; v < size; v++)
            if (v >> b & 1) inside[v] += inside[v ^ (1 << b)];
    for (int t = 0; t < size; t++) {
        long long c = inside[(size - 1) ^ t];
        long long w = c * (c - 1) * (c - 2) / 6;
        ways[t] = __builtin_parity(t) ? -w : w;
    }
    for (int b = 0; b < m; b++)
        for (int v = 0; v < size; v++)
            if (v >> b & 1) ways[v] += ways[v ^ (1 << b)];
    for (int i = 0; i < q; i++) out[i] = ways[r[i]];
    free(inside);
    free(ways);
}

int main(void) {
    int n, q, m;
    if (scanf("%d %d %d", &n, &q, &m) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    long long* out = (long long*)calloc(q, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d", &r[i]);
    count_trios(m, a, n, r, q, out);
    for (int i = 0; i < q; i++) printf("%lld ", out[i]);
    printf("\n");
    free(a);
    free(r);
    free(out);
    return 0;
}
