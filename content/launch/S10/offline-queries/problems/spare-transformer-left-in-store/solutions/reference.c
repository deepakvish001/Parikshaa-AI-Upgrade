#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int key, extra, id; } Row;

static int byKey(const void* a, const void* b) {
    const Row* x = (const Row*)a;
    const Row* y = (const Row*)b;
    return x->key - y->key;
}

static int findAlive(int* nxt, int x) {
    while (nxt[x] != x) {
        nxt[x] = nxt[nxt[x]];
        x = nxt[x];
    }
    return x;
}

/* transformer i has capacity cap[i] and leaves on day out[i]. Write the answers in answer. */
void spare_sizes(int n, const int* cap, const int* out, int q, const int* days, const int* needs, int* answer) {
    Row* items = malloc(n * sizeof(Row));
    Row* leaving = malloc(n * sizeof(Row));
    Row* order = malloc(q * sizeof(Row));
    int* nxt = malloc((n + 1) * sizeof(int));
    for (int i = 0; i < n; i++) items[i] = (Row){cap[i], out[i], i};
    qsort(items, n, sizeof(Row), byKey);
    for (int i = 0; i < n; i++) leaving[i] = (Row){items[i].extra, 0, i};
    for (int i = 0; i <= n; i++) nxt[i] = i;
    for (int i = 0; i < q; i++) order[i] = (Row){days[i], 0, i};
    qsort(leaving, n, sizeof(Row), byKey);
    qsort(order, q, sizeof(Row), byKey);
    int gone = 0;
    for (int j = 0; j < q; j++) {
        int i = order[j].id;
        while (gone < n && leaving[gone].key <= days[i]) {
            int p = leaving[gone].id;
            nxt[p] = p + 1;
            gone++;
        }
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (items[mid].key < needs[i]) lo = mid + 1; else hi = mid;
        }
        int p = findAlive(nxt, lo);
        answer[i] = p < n ? items[p].key : -1;
    }
    free(items); free(leaving); free(order); free(nxt);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* cap = malloc(n * sizeof(int));
    int* out = malloc(n * sizeof(int));
    int* days = malloc(q * sizeof(int));
    int* needs = malloc(q * sizeof(int));
    int* answer = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cap[i]);
    for (int i = 0; i < n; i++) scanf("%d", &out[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &days[i], &needs[i]);
    spare_sizes(n, cap, out, q, days, needs, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
