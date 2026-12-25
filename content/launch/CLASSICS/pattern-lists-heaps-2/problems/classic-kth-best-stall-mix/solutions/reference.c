#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct choice {
    long long loss;
    int last;
};

static void add(struct choice* heap, int* size, long long loss, int last) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].loss > loss) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].loss = loss;
    heap[i].last = last;
}

static struct choice take(struct choice* heap, int* size) {
    struct choice top = heap[0], moved = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && heap[child + 1].loss < heap[child].loss) child++;
        if (heap[child].loss >= moved.loss) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = moved;
    return top;
}

static int by_value(const void* a, const void* b) {
    return *(const int*)a - *(const int*)b;
}

/* Returns the k-th largest value over all mixes, the empty one included. */
long long kth_largest_sum(const int* profit, int n, int k) {
    long long best = 0;
    int* cost = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) {
        if (profit[i] > 0) best += profit[i];
        cost[i] = abs(profit[i]);
    }
    qsort(cost, n, sizeof(int), by_value);
    struct choice* heap = (struct choice*)malloc((2 * k + 2) * sizeof(struct choice));
    int size = 0;
    long long loss = 0;
    add(heap, &size, cost[0], 0);
    for (int step = 1; step < k; step++) {
        struct choice now = take(heap, &size);
        int i = now.last;
        loss = now.loss;
        if (i + 1 < n) {
            add(heap, &size, loss + cost[i + 1], i + 1);
            add(heap, &size, loss + cost[i + 1] - cost[i], i + 1);
        }
    }
    free(cost);
    free(heap);
    return best - loss;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* profit = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &profit[i]);
    printf("%lld\n", kth_largest_sum(profit, n, k));
    free(profit);
    return 0;
}
