#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int root_of(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* Write taken[i] and spare_after[i] for each of the m actors. */
void dress_actors(int n, int m, const int* a, const int* b, int* taken, int* spare_after) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    char* full = (char*)calloc(n + 1, 1);
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    int spare = n;
    for (int i = 0; i < m; i++) {
        int p = root_of(parent, a[i]), q = root_of(parent, b[i]);
        taken[i] = 1;
        if (p == q) {
            if (full[p]) {
                taken[i] = 0;
            } else {
                full[p] = 1;
                spare -= size[p];
            }
        } else if (full[p] && full[q]) {
            taken[i] = 0;
        } else {
            if (size[p] < size[q]) {
                int t = p;
                p = q;
                q = t;
            }
            if (full[p]) spare -= size[q];
            else if (full[q]) spare -= size[p];
            parent[q] = p;
            size[p] += size[q];
            full[p] = full[p] || full[q];
        }
        spare_after[i] = spare;
    }
    free(parent);
    free(size);
    free(full);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    int* taken = (int*)calloc(m, sizeof(int));
    int* spare = (int*)calloc(m, sizeof(int));
    for (int i = 0; i < m; i++)
        if (scanf("%d %d", &a[i], &b[i]) != 2) return 0;
    dress_actors(n, m, a, b, taken, spare);
    for (int i = 0; i < m; i++) printf("%d %d\n", taken[i], spare[i]);
    return 0;
}
