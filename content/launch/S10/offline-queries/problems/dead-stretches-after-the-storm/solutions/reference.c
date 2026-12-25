#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key, id; } Row;

static int rising(const void* a, const void* b) {
    return ((const Row*)a)->key - ((const Row*)b)->key;
}

static void add(int* t, int n, int i, int v) {
    for (; i <= n; i += i & -i) t[i] += v;
}

static int total(const int* t, int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += t[i];
    return s;
}

/* section i has strength a[i - 1]; question j looks at sections ls[j]..rs[j] with force ws[j]. */
void dead_stretches(int n, const int* a, int q, const int* ls, const int* rs, const int* ws, int* answer) {
    Row* on = malloc(n * sizeof(Row));
    Row* off = malloc(n * sizeof(Row));
    Row* order = malloc(q * sizeof(Row));
    int* tree = calloc(n + 1, sizeof(int));
    int m = 0;
    for (int i = 1; i < n; i++) {
        if (a[i - 1] > a[i]) {
            on[m] = (Row){a[i], i};
            off[m++] = (Row){a[i - 1], i};
        }
    }
    for (int j = 0; j < q; j++) order[j] = (Row){ws[j], j};
    qsort(on, m, sizeof(Row), rising);
    qsort(off, m, sizeof(Row), rising);
    qsort(order, q, sizeof(Row), rising);
    int x = 0, y = 0;
    for (int t = 0; t < q; t++) {
        int j = order[t].id, w = ws[j];
        while (x < m && on[x].key < w) add(tree, n, on[x++].id + 1, 1);
        while (y < m && off[y].key < w) add(tree, n, off[y++].id + 1, -1);
        answer[j] = (a[ls[j] - 1] < w) + total(tree, rs[j]) - total(tree, ls[j]);
    }
    free(on); free(off); free(order); free(tree);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* a = malloc(n * sizeof(int));
    int* ls = malloc(q * sizeof(int));
    int* rs = malloc(q * sizeof(int));
    int* ws = malloc(q * sizeof(int));
    int* answer = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &ls[i], &rs[i], &ws[i]);
    dead_stretches(n, a, q, ls, rs, ws, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
