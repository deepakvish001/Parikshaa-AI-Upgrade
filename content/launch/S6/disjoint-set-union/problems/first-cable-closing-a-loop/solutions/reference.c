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

/* Cable i joins a[i] and b[i]. Write the first wasted cable (or -1) and the count of wasted cables. */
void loop_cables(int n, int m, const int* a, const int* b, int* first, int* wasted) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    *first = -1;
    *wasted = 0;
    for (int i = 0; i < m; i++) {
        int ra = root(parent, a[i]), rb = root(parent, b[i]);
        if (ra == rb) {
            (*wasted)++;
            if (*first == -1) *first = i + 1;
        } else {
            if (size[ra] < size[rb]) {
                int hold = ra;
                ra = rb;
                rb = hold;
            }
            parent[rb] = ra;
            size[ra] += size[rb];
        }
    }
    free(parent);
    free(size);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    int first, wasted;
    loop_cables(n, m, a, b, &first, &wasted);
    printf("%d %d\n", first, wasted);
    free(a);
    free(b);
    return 0;
}
