#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key, id; } Row;

static int falling(const void* a, const void* b) {
    return ((const Row*)b)->key - ((const Row*)a)->key;
}

static void add(int* t, int n, int i, int x) {
    for (; i <= n; i += i & -i) t[i] += x;
}

static int total(const int* t, int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += t[i];
    return s;
}

static int find(int* top, int x) {
    while (top[x] != x) {
        top[x] = top[top[x]];
        x = top[x];
    }
    return x;
}

/* poles are 1..n; parent, strength and houses have index 0 unused. Write the counts in answer. */
void powered_houses(int n, const int* parent, const int* strength, const int* houses, int q, const int* vs, const int* ws, int* answer) {
    int* sz = malloc((n + 1) * sizeof(int));
    int* tin = malloc((n + 1) * sizeof(int));
    int* nextFree = malloc((n + 1) * sizeof(int));
    int* tree = calloc(n + 2, sizeof(int));
    int* top = malloc((n + 1) * sizeof(int));
    Row* lines = malloc(n * sizeof(Row));
    Row* order = malloc(q * sizeof(Row));
    for (int i = 0; i <= n; i++) {
        sz[i] = 1;
        top[i] = i;
    }
    for (int i = n; i >= 2; i--) sz[parent[i]] += sz[i];
    tin[1] = 1;
    nextFree[1] = 2;
    for (int i = 2; i <= n; i++) {
        tin[i] = nextFree[parent[i]];
        nextFree[parent[i]] += sz[i];
        nextFree[i] = tin[i] + 1;
        lines[i - 2] = (Row){strength[i], i};
    }
    for (int j = 0; j < q; j++) order[j] = (Row){ws[j], j};
    qsort(lines, n - 1, sizeof(Row), falling);
    qsort(order, q, sizeof(Row), falling);
    int used = 0;
    for (int k = 0; k < q; k++) {
        int j = order[k].id;
        while (used < n - 1 && lines[used].key >= ws[j]) {
            int c = lines[used].id, p = parent[c];
            int x = houses[c] + total(tree, tin[c] + sz[c] - 1) - total(tree, tin[c] - 1);
            int t = find(top, p);
            add(tree, n, tin[p], x);
            if (t > 1) add(tree, n, tin[parent[t]], -x);
            top[c] = t;
            used++;
        }
        int v = vs[j];
        answer[j] = houses[v] + total(tree, tin[v] + sz[v] - 1) - total(tree, tin[v] - 1);
    }
    free(sz); free(tin); free(nextFree); free(tree); free(top); free(lines); free(order);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* parent = calloc(n + 1, sizeof(int));
    int* strength = calloc(n + 1, sizeof(int));
    int* houses = calloc(n + 1, sizeof(int));
    int* vs = malloc(q * sizeof(int));
    int* ws = malloc(q * sizeof(int));
    int* answer = malloc(q * sizeof(int));
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &strength[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &houses[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &vs[i], &ws[i]);
    powered_houses(n, parent, strength, houses, q, vs, ws, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
