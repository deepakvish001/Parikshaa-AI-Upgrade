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

/* Question i is (t[i], a[i], b[i]). Print "yes"/"no" for each question, in order. */
void same_circle(int n, int q, const int* t, const int* a, const int* b) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* size = (int*)malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        size[i] = 1;
    }
    for (int i = 0; i < q; i++) {
        int ra = root(parent, a[i]), rb = root(parent, b[i]);
        if (t[i] == 1) {
            if (ra == rb) continue;
            if (size[ra] < size[rb]) {
                int hold = ra;
                ra = rb;
                rb = hold;
            }
            parent[rb] = ra;
            size[ra] += size[rb];
        } else {
            puts(ra == rb ? "yes" : "no");
        }
    }
    free(parent);
    free(size);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* t = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &t[i], &a[i], &b[i]);
    same_circle(n, q, t, a, b);
    free(t);
    free(a);
    free(b);
    return 0;
}
