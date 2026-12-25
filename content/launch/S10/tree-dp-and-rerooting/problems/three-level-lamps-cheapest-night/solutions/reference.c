#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* level[1..n] and cost[1..n]; road i joins u[i] and v[i]. Returns the cost or -1. */
long long cheapest_night(int n, const int* level, const int* cost, const int* u, const int* v) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        to[++edges] = v[i];
        next[edges] = head[u[i]];
        head[u[i]] = edges;
        to[++edges] = u[i];
        next[edges] = head[v[i]];
        head[v[i]] = edges;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    for (int at = 0, size = 1; at < size; at++) {
        int x = order[at];
        for (int e = head[x]; e != 0; e = next[e])
            if (to[e] != parent[x]) {
                parent[to[e]] = x;
                order[size++] = to[e];
            }
    }
    const long long far = 1000000000000000000LL;
    long long(*total)[3][3] = malloc((n + 1) * sizeof(*total));
    for (int x = 0; x <= n; x++)
        for (int t = 0; t < 3; t++) total[x][t][0] = 0, total[x][t][1] = total[x][t][2] = far;
    long long best[3][3];
    for (int at = n - 1; at >= 0; at--) {
        int x = order[at];
        for (int own = 0; own < 3; own++)
            for (int up = 0; up < 3; up++) {
                int need = (6 - level[x] - own - up) % 3;
                long long value = own * (long long)cost[x] + total[x][own][need];
                best[own][up] = value < far ? value : far;
            }
        int p = parent[x];
        if (p == 0) continue;
        for (int t = 0; t < 3; t++) {
            long long merged[3] = {far, far, far};
            for (int r = 0; r < 3; r++)
                for (int y = 0; y < 3; y++) {
                    long long value = total[p][t][r] + best[y][t];
                    if (value < merged[(r + y) % 3]) merged[(r + y) % 3] = value;
                }
            for (int r = 0; r < 3; r++) total[p][t][r] = merged[r];
        }
    }
    long long answer = best[0][0];
    if (best[1][0] < answer) answer = best[1][0];
    if (best[2][0] < answer) answer = best[2][0];
    return answer < far ? answer : -1;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* level = (int*)calloc(n + 1, sizeof(int));
    int* cost = (int*)calloc(n + 1, sizeof(int));
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &level[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &cost[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", cheapest_night(n, level, cost, u, v));
    return 0;
}
