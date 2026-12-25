#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a min-heap of long long; push x, then take the smallest out */
static long long push_pop(long long* heap, int size, long long x) {
    if (x <= heap[0]) return x;
    long long out = heap[0];
    int i = 0;
    while (2 * i + 1 < size) {
        int child = 2 * i + 1;
        if (child + 1 < size && heap[child + 1] < heap[child]) child++;
        if (heap[child] >= x) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = x;
    return out;
}

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* runs has 3n numbers. Returns the smallest early sum minus late sum. */
long long min_difference(int n, const int* runs) {
    long long* left = (long long*)malloc(3 * n * sizeof(long long));
    long long* low = (long long*)malloc(n * sizeof(long long));
    long long* high = (long long*)malloc(n * sizeof(long long));
    long long total = 0;
    for (int i = 0; i < n; i++) {
        low[i] = -(long long)runs[i];
        total += runs[i];
    }
    qsort(low, n, sizeof(long long), by_value);
    left[n - 1] = total;
    for (int i = n; i < 2 * n; i++) {
        total += runs[i] + push_pop(low, n, -(long long)runs[i]);
        left[i] = total;
    }
    long long late = 0;
    for (int i = 0; i < n; i++) {
        high[i] = runs[2 * n + i];
        late += high[i];
    }
    qsort(high, n, sizeof(long long), by_value);
    long long best = left[2 * n - 1] - late;
    for (int i = 2 * n - 1; i >= n; i--) {
        late += runs[i] - push_pop(high, n, runs[i]);
        if (left[i - 1] - late < best) best = left[i - 1] - late;
    }
    free(left);
    free(low);
    free(high);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* runs = (int*)malloc(3 * n * sizeof(int));
    for (int i = 0; i < 3 * n; i++) scanf("%d", &runs[i]);
    printf("%lld\n", min_difference(n, runs));
    free(runs);
    return 0;
}
