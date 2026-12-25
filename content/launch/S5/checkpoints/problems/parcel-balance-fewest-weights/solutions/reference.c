#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int total, used; } Way;

static void place(int n, const int* w, int i, int total, int used, Way* ways, int* size) {
    if (i == n) {
        Way x = {total, used};
        ways[(*size)++] = x;
        return;
    }
    place(n, w, i + 1, total, used, ways, size);
    place(n, w, i + 1, total + w[i], used + 1, ways, size);
    place(n, w, i + 1, total - w[i], used + 1, ways, size);
}

static int by_total(const void* a, const void* b) {
    const Way* x = a;
    const Way* y = b;
    if (x->total != y->total) return x->total < y->total ? -1 : 1;
    return x->used - y->used;
}

/* Write the q answers into out. */
void fewest_weights(int n, const int* weights, int q, const int* parcels, int* out) {
    int all = 1;
    for (int i = 0; i < n; i++) all *= 3;
    Way* ways = (Way*)malloc(all * sizeof(Way));
    int size = 0;
    place(n, weights, 0, 0, 0, ways, &size);
    qsort(ways, size, sizeof(Way), by_total);
    for (int k = 0; k < q; k++) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (ways[mid].total < parcels[k]) lo = mid + 1;
            else hi = mid;
        }
        out[k] = lo < size && ways[lo].total == parcels[k] ? ways[lo].used : -1;
    }
    free(ways);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* weights = (int*)malloc(n * sizeof(int));
    int* parcels = (int*)malloc(q * sizeof(int));
    int* out = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &weights[i]);
    for (int i = 0; i < q; i++) scanf("%d", &parcels[i]);
    fewest_weights(n, weights, q, parcels, out);
    for (int i = 0; i < q; i++) printf("%s%d", i ? " " : "", out[i]);
    printf("\n");
    return 0;
}
