#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
typedef struct { long long v[60][60]; } Grid;

static void times(const Grid* x, const Grid* y, Grid* z, int size) {
    for (int i = 0; i < size; i++)
        for (int j = 0; j < size; j++) {
            long long sum = 0;
            for (int k = 0; k < size; k++) sum = (sum + x->v[i][k] * y->v[k][j]) % MOD;
            z->v[i][j] = sum;
        }
}
/* Lane i joins a[i] and b[i], islands are 1..n. Returns the count modulo 10^9 + 7. */
long long count_cruises(int n, int m, int s, int t, long long k, const int* a, const int* b) {
    static long long table[30][30], degree[30];
    static Grid step, next;
    long long state[60], grown[60];
    for (int i = 0; i < m; i++) table[a[i] - 1][b[i] - 1] = table[b[i] - 1][a[i] - 1] = 1;
    s--, t--;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) degree[i] += table[i][j];
    if (k == 0) return s == t;
    if (k == 1) return table[s][t];
    for (int i = 0; i < n; i++) {
        long long value = 0;
        for (int j = 0; j < n; j++) value += table[i][j] * table[j][t];
        if (i == t) value -= degree[t];
        state[i] = value % MOD;
        state[n + i] = table[i][t];
    }
    if (k == 2) return state[s];
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) step.v[i][j] = table[i][j];
        step.v[i][n + i] = (1 - degree[i] + MOD) % MOD;
        step.v[n + i][i] = 1;
    }
    for (long long left = k - 2; left > 0;) {
        if (left & 1) {
            for (int i = 0; i < 2 * n; i++) {
                grown[i] = 0;
                for (int j = 0; j < 2 * n; j++) grown[i] = (grown[i] + step.v[i][j] * state[j]) % MOD;
            }
            memcpy(state, grown, sizeof(state));
        }
        left >>= 1;
        if (left) {
            times(&step, &step, &next, 2 * n);
            step = next;
        }
    }
    return state[s];
}

int main(void) {
    int n, m, s, t;
    long long k;
    static int a[500], b[500];
    if (scanf("%d %d %d %d %lld", &n, &m, &s, &t, &k) != 5) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%lld\n", count_cruises(n, m, s, t, k, a, b));
    return 0;
}
