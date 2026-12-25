#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int edge, j, sign; } Event;
typedef struct { int u, v; } House;

static int byEdge(const void* a, const void* b) {
    return ((const Event*)a)->edge - ((const Event*)b)->edge;
}

static int byU(const void* a, const void* b) {
    return ((const House*)a)->u - ((const House*)b)->u;
}

static int rising(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

static int below(const int* v, int n, int x) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (v[mid] < x) lo = mid + 1; else hi = mid;
    }
    return lo;
}

/* house i is at (xs[i], ys[i]); question j is the van (vx[j], vy[j]) with range ds[j]. */
void reachable(int n, const int* xs, const int* ys, int q, const int* vx, const int* vy, const int* ds, int* answer) {
    House* houses = malloc(n * sizeof(House));
    int* values = malloc(n * sizeof(int));
    int* tree = calloc(n + 1, sizeof(int));
    Event* events = malloc(2 * q * sizeof(Event));
    int* low = malloc(q * sizeof(int));
    int* high = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) {
        houses[i] = (House){xs[i] + ys[i], xs[i] - ys[i]};
        values[i] = xs[i] - ys[i];
    }
    qsort(houses, n, sizeof(House), byU);
    qsort(values, n, sizeof(int), rising);
    for (int j = 0; j < q; j++) {
        int u = vx[j] + vy[j], v = vx[j] - vy[j];
        low[j] = below(values, n, v - ds[j]);
        high[j] = below(values, n, v + ds[j] + 1);
        events[2 * j] = (Event){u + ds[j], j, 1};
        events[2 * j + 1] = (Event){u - ds[j] - 1, j, -1};
        answer[j] = 0;
    }
    qsort(events, 2 * q, sizeof(Event), byEdge);
    int used = 0;
    for (int k = 0; k < 2 * q; k++) {
        while (used < n && houses[used].u <= events[k].edge) {
            for (int i = below(values, n, houses[used].v) + 1; i <= n; i += i & -i) tree[i]++;
            used++;
        }
        int j = events[k].j, inside = 0;
        for (int i = high[j]; i > 0; i -= i & -i) inside += tree[i];
        for (int i = low[j]; i > 0; i -= i & -i) inside -= tree[i];
        answer[j] += events[k].sign * inside;
    }
    free(houses); free(values); free(tree); free(events); free(low); free(high);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* xs = malloc(n * sizeof(int));
    int* ys = malloc(n * sizeof(int));
    int* vx = malloc(q * sizeof(int));
    int* vy = malloc(q * sizeof(int));
    int* ds = malloc(q * sizeof(int));
    int* answer = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &xs[i], &ys[i]);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &vx[i], &vy[i], &ds[i]);
    reachable(n, xs, ys, q, vx, vy, ds, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
