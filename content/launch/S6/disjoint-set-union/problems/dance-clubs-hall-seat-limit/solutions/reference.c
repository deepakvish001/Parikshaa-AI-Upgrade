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

/* Request i is (a[i], b[i]). Print each answer and return the number of clubs. */
int hall_requests(int n, int k, int m, const int* a, const int* b) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    int clubs = n;
    for (int i = 0; i < m; i++) {
        int ra = root(parent, a[i]), rb = root(parent, b[i]);
        if (ra == rb) {
            puts("same");
        } else if (size[ra] + size[rb] > k) {
            puts("full");
        } else {
            if (size[ra] < size[rb]) {
                int hold = ra;
                ra = rb;
                rb = hold;
            }
            parent[rb] = ra;
            size[ra] += size[rb];
            clubs--;
            puts("joined");
        }
    }
    free(parent);
    free(size);
    return clubs;
}

int main(void) {
    int n, k, m;
    if (scanf("%d %d %d", &n, &k, &m) != 3) return 0;
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%d\n", hall_requests(n, k, m, a, b));
    free(a);
    free(b);
    return 0;
}
