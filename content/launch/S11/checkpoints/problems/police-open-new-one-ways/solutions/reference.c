#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* root, int x) {
    while (root[x] != x) {
        root[x] = root[root[x]];
        x = root[x];
    }
    return x;
}

/* street i goes from u[i] to v[i]. Returns the fewest new streets. */
int new_streets(int n, int m, const int* u, const int* v) {
    int* root = (int*)malloc(sizeof(int) * (n + 1));
    int* balance = (int*)calloc(n + 1, sizeof(int));
    int* surplus = (int*)calloc(n + 1, sizeof(int));
    char* used = (char*)calloc(n + 1, 1);
    for (int x = 0; x <= n; x++) root[x] = x;
    for (int i = 0; i < m; i++) {
        balance[u[i]]++;
        balance[v[i]]--;
        used[u[i]] = 1;
        used[v[i]] = 1;
        root[find_root(root, u[i])] = find_root(root, v[i]);
    }
    for (int x = 1; x <= n; x++)
        if (balance[x] > 0) surplus[find_root(root, x)] += balance[x];
    int total = 0;
    for (int x = 1; x <= n; x++)
        if (used[x] && find_root(root, x) == x) total += surplus[x] > 0 ? surplus[x] : 1;
    free(root);
    free(balance);
    free(surplus);
    free(used);
    return total - 1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(sizeof(int) * m);
    int* v = (int*)malloc(sizeof(int) * m);
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", new_streets(n, m, u, v));
    return 0;
}
