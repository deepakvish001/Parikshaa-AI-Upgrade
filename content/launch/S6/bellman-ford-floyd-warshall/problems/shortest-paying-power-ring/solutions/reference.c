#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long at[100][100];
} Table;

static void join_tables(int n, const Table* a, const Table* b, Table* c) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) c->at[i][j] = 1LL << 61;
        for (int k = 0; k < n; k++)
            for (int j = 0; j < n; j++) {
                long long through = a->at[i][k] + b->at[k][j];
                if (through < c->at[i][j]) c->at[i][j] = through;
            }
    }
}

int shortest_ring(int n, int m, const int* u, const int* v, const int* w) {
    static Table powers[8], current, candidate;
    const long long INF = 1000000000000000LL;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) {
            powers[0].at[i][j] = i == j ? 0 : INF;
            current.at[i][j] = i == j ? 0 : INF;
        }
    for (int i = 0; i < m; i++)
        if (w[i] < powers[0].at[u[i] - 1][v[i] - 1]) powers[0].at[u[i] - 1][v[i] - 1] = w[i];
    int count = 1;
    while ((1 << count) <= n) {
        join_tables(n, &powers[count - 1], &powers[count - 1], &powers[count]);
        count++;
    }
    int used = 0;
    for (int bit = count - 1; bit >= 0; bit--) {
        join_tables(n, &current, &powers[bit], &candidate);
        int earns = 0;
        for (int i = 0; i < n; i++)
            if (candidate.at[i][i] < 0) earns = 1;
        if (!earns) {
            current = candidate;
            used += 1 << bit;
        }
    }
    return used < n ? used + 1 : -1;
}

int main(void) {
    static int u[5000], v[5000], w[5000];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%d\n", shortest_ring(n, m, u, v, w));
    return 0;
}
