#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int rows, runs, rollers;
static int parent[100005], length[100005], how_many[100005], total[100005];

static int find_root(int v) {
    while (parent[v] != v) {
        parent[v] = parent[parent[v]];
        v = parent[v];
    }
    return v;
}

static void note(int len, int sign) {
    runs += sign;
    rollers += sign * len;
    for (int i = len; i <= rows; i += i & -i) {
        how_many[i] += sign;
        total[i] += sign * len;
    }
}

static void join_roller(int v) {
    parent[v] = v;
    length[v] = 1;
    for (int side = v - 1; side <= v + 1; side += 2) {
        if (side < 1 || side > rows || parent[side] == 0) continue;
        int other = find_root(side);
        note(length[other], -1);
        parent[other] = v;
        length[v] += length[other];
    }
    note(length[v], 1);
}

/* asks[i] = {t, len}; answers[i] receives the count. */
void count_places(int n, int m, const int* breaks, int q, int (*asks)[2], int* answers) {
    rows = n;
    char* broken = (char*)calloc(n + 1, 1);
    for (int i = 0; i < m; i++) broken[breaks[i]] = 1;
    for (int v = 1; v <= n; v++)
        if (!broken[v]) join_roller(v);
    int* head = (int*)malloc((m + 1) * sizeof(int));
    int* next = (int*)malloc(q * sizeof(int));
    for (int t = 0; t <= m; t++) head[t] = -1;
    for (int i = 0; i < q; i++) {
        next[i] = head[asks[i][0]];
        head[asks[i][0]] = i;
    }
    int now = m;
    for (int t = m; t >= 0; t--) {
        for (int i = head[t]; i >= 0; i = next[i]) {
            while (now > t) join_roller(breaks[--now]);
            int need = asks[i][1], short_runs = 0, short_total = 0;
            for (int j = need - 1; j > 0; j -= j & -j) {
                short_runs += how_many[j];
                short_total += total[j];
            }
            answers[i] = rollers - short_total - (need - 1) * (runs - short_runs);
        }
    }
    free(broken);
    free(head);
    free(next);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* breaks = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &breaks[i]);
    int (*asks)[2] = malloc(q * sizeof(*asks));
    for (int i = 0; i < q; i++) scanf("%d %d", &asks[i][0], &asks[i][1]);
    int* answers = (int*)malloc(q * sizeof(int));
    count_places(n, m, breaks, q, asks, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
