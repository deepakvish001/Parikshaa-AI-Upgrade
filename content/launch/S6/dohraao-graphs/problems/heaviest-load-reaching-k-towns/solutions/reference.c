#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int u, v, w;
} Road;


static int group[40000], size_of[40000], limit_of[40000], jumps[16][40000];

static int find_group(int x) {
    while (group[x] != x) {
        group[x] = group[group[x]];
        x = group[x];
    }
    return x;
}

static int stronger_first(const void* a, const void* b) {
    return ((const Road*)b)->w - ((const Road*)a)->w;
}

void heaviest_loads(int n, int m, Road* roads, int q, const int* qs, const int* qk, int* answers) {
    int total = 2 * n;
    int* above = jumps[0];
    for (int i = 0; i < total; i++) {
        group[i] = above[i] = i;
        size_of[i] = 1;
    }
    qsort(roads, m, sizeof(Road), stronger_first);
    int fresh = n;
    for (int i = 0; i < m; i++) {
        int a = find_group(roads[i].u - 1), b = find_group(roads[i].v - 1);
        if (a != b) {
            group[a] = group[b] = above[a] = above[b] = fresh;
            size_of[fresh] = size_of[a] + size_of[b];
            limit_of[fresh] = roads[i].w;
            fresh++;
        }
    }
    for (int j = 1; j < 16; j++)
        for (int x = 0; x < total; x++) jumps[j][x] = jumps[j - 1][jumps[j - 1][x]];
    for (int i = 0; i < q; i++) {
        int x = qs[i] - 1;
        for (int j = 15; j >= 0; j--)
            if (size_of[jumps[j][x]] < qk[i]) x = jumps[j][x];
        answers[i] = above[x] != x ? limit_of[above[x]] : -1;
    }
}

int main(void) {
    static Road roads[20000];
    static int qs[20000], qk[20000], answers[20000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d %d", &roads[i].u, &roads[i].v, &roads[i].w);
    for (int i = 0; i < q; i++) scanf("%d %d", &qs[i], &qk[i]);
    heaviest_loads(n, m, roads, q, qs, qk, answers);
    for (int i = 0; i < q; i++) printf("%d\n", answers[i]);
    return 0;
}
