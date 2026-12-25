#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int* degree_of;
static int room_of_path;

static int by_degree(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    if (degree_of[x - 1] != degree_of[y - 1]) return degree_of[y - 1] - degree_of[x - 1];
    return x - y;
}

static int by_middle(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    int fx = x < room_of_path - x ? x : room_of_path - x;
    int fy = y < room_of_path - y ? y : room_of_path - y;
    return fx != fy ? fy - fx : x - y;
}

/* d[i] is the degree of lighthouse i+1. Writes the cable ends into eu and ev; returns the number of cables, 0 when impossible. */
int cable_tree(int n, const int* d, int D, int* eu, int* ev) {
    long long total = 0;
    for (int i = 0; i < n; i++) total += d[i];
    if (total != 2LL * n - 2) return 0;
    if (n == 2) {
        eu[0] = 1, ev[0] = 2;
        return D == 1;
    }
    int* inner = (int*)malloc(n * sizeof(int));
    int* leaves = (int*)malloc(n * sizeof(int));
    int count_inner = 0, count_leaf = 0, m = 0;
    for (int i = 1; i <= n; i++) {
        if (d[i - 1] > 1) inner[count_inner++] = i;
        else leaves[count_leaf++] = i;
    }
    degree_of = d;
    qsort(inner, count_inner, sizeof(int), by_degree);
    if (D < 2 || D > count_inner + 1) return 0;
    int* places = (int*)malloc(D * sizeof(int));
    int* path = (int*)calloc(D, sizeof(int));
    for (int p = 1; p < D; p++) places[p - 1] = p;
    room_of_path = D;
    qsort(places, D - 1, sizeof(int), by_middle);
    for (int i = 0; i < D - 1; i++) path[places[i]] = inner[i];
    for (int p = 1; p + 1 < D; p++) eu[m] = path[p], ev[m] = path[p + 1], m++;
    /* free sockets as linked stacks, one for each depth that is left */
    int* head = (int*)malloc(D * sizeof(int));
    int* owner = (int*)malloc(2 * n * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int used = 0;
    for (int r = 0; r < D; r++) head[r] = -1;
    for (int p = 1; p < D; p++) {
        int v = path[p], r = (p < D - p ? p : D - p) - 1;
        for (int k = (p > 1) + (p < D - 1); k < d[v - 1]; k++) owner[used] = v, next[used] = head[r], head[r] = used++;
    }
    int room = D - 1;
    for (int i = D - 1; i < count_inner; i++) {
        int v = inner[i];
        while (room > 0 && head[room] < 0) room--;
        if (room == 0) return 0;
        eu[m] = owner[head[room]], ev[m] = v, m++;
        head[room] = next[head[room]];
        for (int k = 1; k < d[v - 1]; k++) owner[used] = v, next[used] = head[room - 1], head[room - 1] = used++;
    }
    int leaf = 0;
    for (int r = 0; r < D; r++)
        for (int s = head[r]; s >= 0; s = next[s]) eu[m] = owner[s], ev[m] = leaves[leaf++], m++;
    free(inner), free(leaves), free(places), free(path), free(head), free(owner), free(next);
    return m;
}

int main(void) {
    int n, D;
    if (scanf("%d %d", &n, &D) != 2) return 0;
    int* d = (int*)malloc(n * sizeof(int));
    int* eu = (int*)malloc(n * sizeof(int));
    int* ev = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    int m = cable_tree(n, d, D, eu, ev);
    if (m == 0) {
        printf("NO\n");
    } else {
        printf("YES\n");
        for (int i = 0; i < m; i++) printf("%d %d\n", eu[i], ev[i]);
    }
    free(d), free(eu), free(ev);
    return 0;
}
