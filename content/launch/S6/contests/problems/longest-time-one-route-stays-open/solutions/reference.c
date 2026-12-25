#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int u, v, l, r;
} Way;

static int later_first(const void* a, const void* b) {
    int x = ((const Way*)a)->r, y = ((const Way*)b)->r;
    return (x < y) - (x > y);
}

static int find_root(int* group, int x) {
    while (group[x] != x) x = group[x] = group[group[x]];
    return x;
}

/* corridor i joins u[i] and v[i] and is open from l[i] to r[i]. Returns the number of minutes. */
int longest_stay(int n, int m, const int* u, const int* v, const int* l, const int* r) {
    Way* ways = (Way*)malloc(m * sizeof(Way));
    for (int i = 0; i < m; i++) ways[i] = (Way){u[i], v[i], l[i], r[i]};
    qsort(ways, m, sizeof(Way), later_first);
    int* group = (int*)malloc((n + 1) * sizeof(int));
    int best = 0;
    for (int s = 0; s < m; s++) {
        int start = l[s];
        for (int x = 0; x <= n; x++) group[x] = x;
        for (int i = 0; i < m; i++) {
            if (ways[i].r - start + 1 <= best) break;
            if (ways[i].l > start) continue;
            int a = find_root(group, ways[i].u), b = find_root(group, ways[i].v);
            group[a] = b;
            if (find_root(group, 1) == find_root(group, n)) {
                best = ways[i].r - start + 1;
                break;
            }
        }
    }
    free(ways);
    free(group);
    return best;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    int* l = (int*)malloc(m * sizeof(int));
    int* r = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &u[i], &v[i], &l[i], &r[i]);
    printf("%d\n", longest_stay(n, m, u, v, l, r));
    return 0;
}
