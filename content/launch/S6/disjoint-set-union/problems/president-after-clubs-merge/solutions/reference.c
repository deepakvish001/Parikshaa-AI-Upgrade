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

/* News i is (t[i], a[i], b[i]); b[i] is 0 unless t[i] is 1. Print the answer of each type 2. */
void presidents(int n, int q, const int* t, const int* a, const int* b) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    int* boss = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
        boss[i] = i;
    }
    for (int i = 0; i < q; i++) {
        int ra = root(parent, a[i]);
        if (t[i] == 1) {
            int rb = root(parent, b[i]);
            if (ra == rb) continue;
            if (size[rb] > size[ra] || (size[rb] == size[ra] && boss[rb] < boss[ra])) {
                int hold = ra;
                ra = rb;
                rb = hold;
            }
            parent[rb] = ra;
            size[ra] += size[rb];
        } else if (t[i] == 2) {
            printf("%d\n", boss[ra]);
        } else {
            boss[ra] = a[i];
        }
    }
    free(parent);
    free(size);
    free(boss);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* t = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%d %d", &t[i], &a[i]);
        if (t[i] == 1) scanf("%d", &b[i]);
    }
    presidents(n, q, t, a, b);
    free(t);
    free(a);
    free(b);
    return 0;
}
