#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
static long long walks(long long matrix[40][40], int n, long long L, int s, int t) {
    long long row[40] = {0};
    row[s] = 1;
    while (L > 0) {
        if (L & 1) {
            long long out[40] = {0};
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++) out[j] = (out[j] + row[i] * matrix[i][j]) % MOD;
            memcpy(row, out, sizeof(out));
        }
        long long square[40][40] = {{0}};
        for (int i = 0; i < n; i++)
            for (int k = 0; k < n; k++)
                for (int j = 0; j < n; j++) square[i][j] = (square[i][j] + matrix[i][k] * matrix[k][j]) % MOD;
        memcpy(matrix, square, sizeof(square));
        L >>= 1;
    }
    return row[t];
}

/* plots are numbered from 1; path i goes from from[i] to to[i]. */
long long count_walks(int n, int m, const int* from, const int* to, long long L, int s, int t, int w) {
    static long long every[40][40], dry[40][40];
    for (int i = 0; i < m; i++) every[from[i] - 1][to[i] - 1]++;
    memcpy(dry, every, sizeof(every));
    for (int i = 0; i < n; i++) dry[i][w - 1] = dry[w - 1][i] = 0;
    long long total = walks(every, n, L, s - 1, t - 1);
    long long avoiding = walks(dry, n, L, s - 1, t - 1);
    return (total - avoiding + MOD) % MOD;
}

int main(void) {
    int n, m, s, t, w;
    long long L;
    if (scanf("%d %d %lld %d %d %d", &n, &m, &L, &s, &t, &w) != 6) return 0;
    static int from[400], to[400];
    for (int i = 0; i < m; i++) scanf("%d %d", &from[i], &to[i]);
    printf("%lld\n", count_walks(n, m, from, to, L, s, t, w));
    return 0;
}
