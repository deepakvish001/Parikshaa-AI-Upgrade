#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MC 205
static int A[MC][MC];

static void hungarian(int n, int m, long long* u, long long* v, int* p) {
    static int way[MC], used[MC];
    static long long low[MC];
    const long long far = 1000000000000000000LL;
    for (int i = 0; i <= n; i++) u[i] = 0;
    for (int j = 0; j <= m; j++) { v[j] = 0; p[j] = 0; way[j] = 0; }
    for (int i = 1; i <= n; i++) {
        p[0] = i;
        int j0 = 0;
        for (int j = 0; j <= m; j++) { low[j] = far; used[j] = 0; }
        do {
            used[j0] = 1;
            int i0 = p[j0], j1 = 0;
            long long delta = far;
            for (int j = 1; j <= m; j++) {
                if (used[j]) continue;
                long long cur = A[i0 - 1][j - 1] - u[i0] - v[j];
                if (cur < low[j]) { low[j] = cur; way[j] = j0; }
                if (low[j] < delta) { delta = low[j]; j1 = j; }
            }
            for (int j = 0; j <= m; j++) {
                if (used[j]) { u[p[j]] += delta; v[j] -= delta; }
                else low[j] -= delta;
            }
            j0 = j1;
        } while (p[j0] != 0);
        while (j0) {
            int j1 = way[j0];
            p[j0] = p[j1];
            j0 = j1;
        }
    }
}

/* cost[i * n + j] is the minutes to alter dress j for dancer i. */
int fitting_pairs(int n, const int* cost) {
    static long long u[MC], v[MC];
    static int p[MC], holder[MC], stack[MC];
    static char reach[MC][MC];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++) A[i][j] = cost[i * n + j];
    hungarian(n, n, u, v, p);
    for (int j = 0; j < n; j++) holder[j] = p[j + 1] - 1;
    for (int start = 0; start < n; start++) {
        for (int i = 0; i < n; i++) reach[start][i] = 0;
        reach[start][start] = 1;
        int top = 0;
        stack[top++] = start;
        while (top > 0) {
            int i = stack[--top];
            for (int j = 0; j < n; j++) {
                int k = holder[j];
                if (A[i][j] == u[i + 1] + v[j + 1] && !reach[start][k]) {
                    reach[start][k] = 1;
                    stack[top++] = k;
                }
            }
        }
    }
    int total = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (A[i][j] == u[i + 1] + v[j + 1] && reach[holder[j]][i]) total++;
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static int cost[6400];
    for (int i = 0; i < n * n; i++) scanf("%d", &cost[i]);
    printf("%d\n", fitting_pairs(n, cost));
    return 0;
}
