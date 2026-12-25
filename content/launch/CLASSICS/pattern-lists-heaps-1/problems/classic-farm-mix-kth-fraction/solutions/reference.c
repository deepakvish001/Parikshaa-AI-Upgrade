#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    double value;
    int i, j;
} Mix;

static void sink(Mix* heap, int size, int at) {
    Mix moving = heap[at];
    while (2 * at + 1 < size) {
        int child = 2 * at + 1;
        if (child + 1 < size && heap[child + 1].value < heap[child].value) child++;
        if (heap[child].value >= moving.value) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = moving;
}

/* sizes: 1 and then primes, increasing. Writes oil and water of the k-th smallest sizes[i] / sizes[j], i < j. */
void kth_fraction(const int* sizes, int n, int k, int* oil, int* water) {
    int last = n - 1, size = last;
    Mix* heap = (Mix*)malloc(n * sizeof(Mix));
    for (int i = 0; i < last; i++) {
        heap[i].value = (double)sizes[i] / sizes[last];
        heap[i].i = i;
        heap[i].j = last;
    }
    for (int at = size / 2 - 1; at >= 0; at--) sink(heap, size, at);
    for (int step = 1; step < k; step++) {
        int i = heap[0].i, j = heap[0].j;
        if (j - 1 > i) {
            heap[0].value = (double)sizes[i] / sizes[j - 1];
            heap[0].j = j - 1;
        } else {
            heap[0] = heap[--size];
        }
        sink(heap, size, 0);
    }
    *oil = sizes[heap[0].i];
    *water = sizes[heap[0].j];
    free(heap);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* sizes = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &sizes[i]);
    int oil, water;
    kth_fraction(sizes, n, k, &oil, &water);
    printf("%d %d\n", oil, water);
    free(sizes);
    return 0;
}
