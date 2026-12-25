#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static void times(long long x[40][40], long long y[40][40], long long z[40][40], int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) z[i][j] = 0;
        for (int k = 0; k < n; k++)
            for (int j = 0; j < n; j++) z[i][j] = (z[i][j] + x[i][k] * y[k][j]) % MOD;
    }
}

/* fountains are numbered from 1; path i goes from from[i] to to[i] and arch[i] is r. */
long long total_arches(int n, int m, const int* from, const int* to, const int* arch, long long L, int s, int t) {
    static long long A[40][40], D[40][40], left[40][40], right[40][40], square[40][40];
    for (int i = 0; i < m; i++) {
        A[from[i] - 1][to[i] - 1]++;
        D[from[i] - 1][to[i] - 1] += arch[i];
    }
    long long ways[40] = {0}, arches[40] = {0};
    ways[s - 1] = 1;
    for (; L > 0; L >>= 1) {
        if (L & 1) {
            long long nw[40] = {0}, na[40] = {0};
            for (int j = 0; j < n; j++)
                for (int i = 0; i < n; i++) {
                    nw[j] = (nw[j] + ways[i] * A[i][j]) % MOD;
                    na[j] = (na[j] + ways[i] * D[i][j] + arches[i] * A[i][j] % MOD) % MOD;
                }
            memcpy(ways, nw, sizeof(nw));
            memcpy(arches, na, sizeof(na));
        }
        times(A, D, left, n);
        times(D, A, right, n);
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) D[i][j] = (left[i][j] + right[i][j]) % MOD;
        times(A, A, square, n);
        memcpy(A, square, sizeof(square));
    }
    return arches[t - 1];
}

int main(void) {
    int n, m, s, t;
    long long L;
    if (scanf("%d %d %lld %d %d", &n, &m, &L, &s, &t) != 5) return 0;
    static int from[400], to[400], arch[400];
    for (int i = 0; i < m; i++) scanf("%d %d %d", &from[i], &to[i], &arch[i]);
    printf("%lld\n", total_arches(n, m, from, to, arch, L, s, t));
    return 0;
}
