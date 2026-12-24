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

static int link_towers(int* parent, int a, int b) {
    int ra = root(parent, a), rb = root(parent, b);
    if (ra == rb) return 0;
    parent[ra] = rb;
    return 1;
}

/* Order i is (t[i], a[i], b[i]). Print "pieces networks" after each order. */
void tower_orders(int n, int q, const int* t, const int* a, const int* b) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* after = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        after[i] = i;
    }
    int networks = n;
    for (int i = 0; i < q; i++) {
        int laid = 0;
        if (t[i] == 1) {
            for (int gap = root(after, a[i]); gap < b[i]; gap = root(after, gap + 1)) {
                laid++;
                networks -= link_towers(parent, gap, gap + 1);
                after[gap] = gap + 1;
            }
        } else {
            networks -= link_towers(parent, a[i], b[i]);
        }
        printf("%d %d\n", laid, networks);
    }
    free(parent);
    free(after);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* t = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &t[i], &a[i], &b[i]);
    tower_orders(n, q, t, a, b);
    free(t);
    free(a);
    free(b);
    return 0;
}
