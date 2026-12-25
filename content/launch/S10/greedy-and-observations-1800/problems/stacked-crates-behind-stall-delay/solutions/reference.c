#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long due;
    int id;
} Item;
static int by_due(const void* a, const void* b) {
    const Item* x = (const Item*)a;
    const Item* y = (const Item*)b;
    if (x->due != y->due) return x->due < y->due ? -1 : 1;
    return x->id - y->id;
}
/* p[i] is the crate number (from 1) on top of crate i, or 0. Returns the smallest possible largest delay. */
long long worst_delay(int n, const int* p, const int* t, const int* d) {
    Item* order = (Item*)malloc(n * sizeof(Item));
    for (int i = 0; i < n; i++) {
        order[i].due = d[i];
        order[i].id = i;
    }
    for (int i = n - 1; i >= 0; i--)
        if (p[i] && order[i].due - t[i] < order[p[i] - 1].due) order[p[i] - 1].due = order[i].due - t[i];
    qsort(order, n, sizeof(Item), by_due);
    long long time = 0, worst = 0;
    for (int k = 0; k < n; k++) {
        int i = order[k].id;
        time += t[i];
        if (time - d[i] > worst) worst = time - d[i];
    }
    free(order);
    return worst;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* t = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &p[i], &t[i], &d[i]);
    printf("%lld\n", worst_delay(n, p, t, d));
    return 0;
}
