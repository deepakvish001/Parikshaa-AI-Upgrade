#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_room(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* cable i joins u[i] and v[i]. Returns "TREE", "LOOP", "APART" or "BOTH". */
const char* check_wiring(int n, int m, const int* u, const int* v) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) parent[i] = i;
    int groups = n, loop = 0;
    for (int i = 0; i < m; i++) {
        int a = find_room(parent, u[i]), b = find_room(parent, v[i]);
        if (a == b) {
            loop = 1;
        } else {
            parent[a] = b;
            groups--;
        }
    }
    free(parent);
    if (loop) return groups > 1 ? "BOTH" : "LOOP";
    return groups > 1 ? "APART" : "TREE";
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++)
        if (scanf("%d %d", &u[i], &v[i]) != 2) return 0;
    puts(check_wiring(n, m, u, v));
    free(u);
    free(v);
    return 0;
}
