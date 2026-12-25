#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Friendship i is (u[i], v[i]) and question i is (a[i], b[i]). Print "number size" for each question. */
void first_linked(int n, int m, const int* u, const int* v, int p, const int* a, const int* b) {
    int never = m + 1;
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* when = (int*)malloc((n + 1) * sizeof(int));
    int* grown = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
        when[i] = never;
    }
    for (int i = 0; i < m; i++) {
        int x = u[i], y = v[i];
        while (parent[x] != x) x = parent[x];
        while (parent[y] != y) y = parent[y];
        if (x == y) continue;
        if (size[x] < size[y]) {
            int hold = x;
            x = y;
            y = hold;
        }
        parent[y] = x;
        size[x] += size[y];
        when[y] = i + 1;
        grown[y] = size[x];
    }
    for (int i = 0; i < p; i++) {
        int x = a[i], y = b[i];
        int time = 0, group = 1;
        while (x != y) {
            if (when[x] > when[y]) {
                int hold = x;
                x = y;
                y = hold;
            }
            if (when[x] == never) {
                time = -1;
                group = 0;
                break;
            }
            time = when[x];
            group = grown[x];
            x = parent[x];
        }
        printf("%d %d\n", time, group);
    }
    free(parent);
    free(size);
    free(when);
    free(grown);
}

int main(void) {
    int n, m, p;
    if (scanf("%d %d %d", &n, &m, &p) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* a = (int*)malloc(p * sizeof(int));
    int* b = (int*)malloc(p * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < p; i++) scanf("%d %d", &a[i], &b[i]);
    first_linked(n, m, u, v, p, a, b);
    free(u);
    free(v);
    free(a);
    free(b);
    return 0;
}
