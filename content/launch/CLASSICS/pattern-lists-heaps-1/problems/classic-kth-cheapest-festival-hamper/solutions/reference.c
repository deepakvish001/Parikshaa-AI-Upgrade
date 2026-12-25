#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int value, from, place;
} Item;

static void sink(Item* heap, int size, int at) {
    Item moving = heap[at];
    while (2 * at + 1 < size) {
        int child = 2 * at + 1;
        if (child + 1 < size && heap[child + 1].value < heap[child].value) child++;
        if (heap[child].value >= moving.value) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = moving;
}

/* prices holds r sorted rows of c values, row after row. Returns the k-th smallest total, one value from every row. */
int kth_hamper(const int* prices, int r, int c, int k) {
    int* totals = (int*)calloc(k, sizeof(int));
    int* merged = (int*)calloc(k, sizeof(int));
    Item* heap = (Item*)malloc(k * sizeof(Item));
    int count = 1;
    for (int s = 0; s < r; s++) {
        const int* row = prices + (size_t)s * c;
        /* totals are sorted, so the items are already a heap */
        int size = count, kept = 0;
        for (int i = 0; i < count; i++) {
            heap[i].value = totals[i] + row[0];
            heap[i].from = i;
            heap[i].place = 0;
        }
        while (size > 0 && kept < k) {
            Item top = heap[0];
            merged[kept++] = top.value;
            if (top.place + 1 < c) {
                heap[0].place = top.place + 1;
                heap[0].value = totals[top.from] + row[top.place + 1];
            } else {
                heap[0] = heap[--size];
            }
            if (size > 0) sink(heap, size, 0);
        }
        memcpy(totals, merged, kept * sizeof(int));
        count = kept;
    }
    int answer = totals[k - 1];
    free(totals);
    free(merged);
    free(heap);
    return answer;
}

int main(void) {
    int r, c, k;
    if (scanf("%d %d %d", &r, &c, &k) != 3) return 0;
    int* prices = (int*)malloc((size_t)r * c * sizeof(int));
    for (int i = 0; i < r * c; i++) scanf("%d", &prices[i]);
    printf("%d\n", kth_hamper(prices, r, c, k));
    free(prices);
    return 0;
}
