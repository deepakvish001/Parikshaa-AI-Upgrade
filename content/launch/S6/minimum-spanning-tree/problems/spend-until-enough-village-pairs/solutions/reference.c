#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_cost_number(const void* a, const void* b) {
    const int* p = (const int*)a;
    const int* q = (const int*)b;
    return p[2] != q[2] ? p[2] - q[2] : p[3] - q[3];
}

static int find_root(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

/* roads[4*i .. 4*i+3] are u, v, c and the road's number. Returns the roads repaired or -1, writes the money. */
int repair_until(int n, int m, long long P, int* roads, long long* money) {
    qsort(roads, m, 4 * sizeof(int), by_cost_number);
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    long long pairs = 0;
    int done = 0, answer = -1;
    *money = 0;
    for (int i = 0; i < m && answer < 0; i++) {
        int* r = roads + 4 * i;
        int a = find_root(parent, r[0]), b = find_root(parent, r[1]);
        if (a == b) continue;
        pairs += (long long)size[a] * size[b];
        parent[a] = b;
        size[b] += size[a];
        done++;
        *money += r[2];
        if (pairs >= P) answer = done;
    }
    free(parent);
    free(size);
    return answer;
}

int main(void) {
    int n, m;
    long long P;
    if (scanf("%d %d %lld", &n, &m, &P) != 3) return 0;
    int* roads = (int*)malloc((4 * m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        scanf("%d %d %d", &roads[4 * i], &roads[4 * i + 1], &roads[4 * i + 2]);
        roads[4 * i + 3] = i;
    }
    long long money;
    int done = repair_until(n, m, P, roads, &money);
    if (done < 0) printf("-1\n");
    else printf("%d %lld\n", done, money);
    free(roads);
    return 0;
}
