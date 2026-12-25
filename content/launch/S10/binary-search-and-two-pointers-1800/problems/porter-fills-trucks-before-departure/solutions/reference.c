#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct truck {
    int leaves, sacks;
};

static int by_leaving(const void* p, const void* q) {
    int x = ((const struct truck*)p)->leaves, y = ((const struct truck*)q)->leaves;
    return (x > y) - (x < y);
}

static int full_trucks(const struct truck* order, int n, int* heap, int x) {
    int size = 0;
    long long clock = 0;
    for (int t = 0; t < n; t++) {
        int trips = (order[t].sacks - 1) / x + 1;
        clock += trips;
        int i = size++;
        while (i > 0 && heap[(i - 1) / 2] < trips) {
            heap[i] = heap[(i - 1) / 2];
            i = (i - 1) / 2;
        }
        heap[i] = trips;
        if (clock > order[t].leaves) {
            clock -= heap[0];
            int last = heap[--size], at = 0;
            while (2 * at + 1 < size) {
                int child = 2 * at + 1;
                if (child + 1 < size && heap[child + 1] > heap[child]) child++;
                if (heap[child] <= last) break;
                heap[at] = heap[child];
                at = child;
            }
            heap[at] = last;
        }
    }
    return size;
}
/* w[i] sacks for truck i, which leaves at minute d[i]. Returns the size or -1. */
int smallest_basket(int n, int k, const int* w, const int* d) {
    struct truck* order = (struct truck*)malloc(n * sizeof(struct truck));
    int* heap = (int*)malloc(n * sizeof(int));
    int lo = 1, hi = 1;
    for (int i = 0; i < n; i++) {
        order[i].leaves = d[i];
        order[i].sacks = w[i];
        if (w[i] > hi) hi = w[i];
    }
    qsort(order, n, sizeof(struct truck), by_leaving);
    if (full_trucks(order, n, heap, hi) < k) return -1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (full_trucks(order, n, heap, mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    free(order);
    free(heap);
    return lo;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &w[i], &d[i]);
    printf("%d\n", smallest_basket(n, k, w, d));
    return 0;
}
