#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void extend_order(int n, int used, const int* before, int* order, int size, int* out, int* count) {
    if (size == n) {
        memcpy(out + (size_t)*count * n, order, n * sizeof(int));
        (*count)++;
        return;
    }
    for (int i = 0; i < n; i++) {
        if (!(used >> i & 1) && (before[i] & used) == before[i]) {
            order[size] = i + 1;
            extend_order(n, used | 1 << i, before, order, size + 1, out, count);
        }
    }
}

/* rule i says a[i] before b[i]. Write the orders, n numbers each, into out. Return how many. */
int all_orders(int n, int m, const int* a, const int* b, int* out) {
    int before[16] = {0}, order[16];
    for (int i = 0; i < m; i++) before[b[i] - 1] |= 1 << (a[i] - 1);
    int done = 0;
    while (1) {
        int ready = 0;
        for (int i = 0; i < n; i++)
            if (!(done >> i & 1) && (before[i] & done) == before[i]) ready |= 1 << i;
        if (!ready) break;
        done |= ready;
    }
    int count = 0;
    if (done == (1 << n) - 1) extend_order(n, 0, before, order, 0, out, &count);
    return count;
}

int main(void) {
    int n, m, a[128], b[128];
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%d %d", &a[i], &b[i]) != 2) return 0;
    int* out = (int*)malloc(10000 * 15 * sizeof(int));
    int count = all_orders(n, m, a, b, out);
    if (count == 0) puts("NONE");
    for (int k = 0; k < count; k++)
        for (int i = 0; i < n; i++) printf("%d%c", out[k * n + i], i + 1 < n ? ' ' : '\n');
    free(out);
    return 0;
}
