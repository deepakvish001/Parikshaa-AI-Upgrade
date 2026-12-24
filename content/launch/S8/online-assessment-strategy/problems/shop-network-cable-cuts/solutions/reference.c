#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[50005], group_size[50005];

static int root(int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

static void unite(int a, int b) {
    a = root(a);
    b = root(b);
    if (a == b) return;
    if (group_size[a] < group_size[b]) {
        int t = a;
        a = b;
        b = t;
    }
    parent[b] = a;
    group_size[a] += group_size[b];
}

/* cut holds 1-based cable numbers. Writes the cut off count after each cut into answer. */
void cut_off(int n, int m, const int* u, const int* v, int q, const int* cut, int* answer) {
    char* gone = (char*)calloc(m, 1);
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        group_size[i] = 1;
    }
    for (int k = 0; k < q; k++) gone[cut[k] - 1] = 1;
    for (int i = 0; i < m; i++)
        if (!gone[i]) unite(u[i], v[i]);
    for (int k = q - 1; k >= 0; k--) {
        answer[k] = n - group_size[root(1)];
        unite(u[cut[k] - 1], v[cut[k] - 1]);
    }
    free(gone);
}

int main(void) {
    int n, m, q;
    static int u[50005], v[50005], cut[50005], answer[50005];
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < q; i++) scanf("%d", &cut[i]);
    cut_off(n, m, u, v, q, cut, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
