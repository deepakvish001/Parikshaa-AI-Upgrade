#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

/* Cable i joins a[i] and b[i]. Write the number of networks after cable i into counts[i]. */
void network_counts(int n, int m, const int* a, const int* b, int* counts) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    int groups = n;
    for (int i = 0; i < m; i++) {
        int ra = root(parent, a[i]), rb = root(parent, b[i]);
        if (ra != rb) {
            if (size[ra] < size[rb]) {
                int hold = ra;
                ra = rb;
                rb = hold;
            }
            parent[rb] = ra;
            size[ra] += size[rb];
            groups--;
        }
        counts[i] = groups;
    }
    free(parent);
    free(size);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    int* counts = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    network_counts(n, m, a, b, counts);
    for (int i = 0; i < m; i++) printf("%d\n", counts[i]);
    free(a);
    free(b);
    free(counts);
    return 0;
}
