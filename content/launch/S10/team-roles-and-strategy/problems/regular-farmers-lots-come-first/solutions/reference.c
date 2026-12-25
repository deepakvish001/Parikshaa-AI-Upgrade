#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int heap[40005], size_of_heap;
static void heap_push(int value) {
    int at = ++size_of_heap;
    while (at > 1 && heap[at / 2] < value) {
        heap[at] = heap[at / 2];
        at /= 2;
    }
    heap[at] = value;
}

static int heap_pop(void) {
    int top = heap[1];
    int last = heap[size_of_heap--];
    int at = 1;
    while (2 * at <= size_of_heap) {
        int child = 2 * at;
        if (child < size_of_heap && heap[child + 1] > heap[child]) child++;
        if (heap[child] <= last) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = last;
    return top;
}

static int by_cut(const void* x, const void* y) {
    const int* a = x;
    const int* b = y;
    return (a[0] > b[0]) - (a[0] < b[0]);
}

/* d[i], c[i], r[i]: minutes, cut-off and regular flag of lot i+1. Returns the count, or -1. */
int most_sold(int n, const int* d, const int* c, const int* r) {
    int (*lots)[3] = malloc(n * sizeof(*lots));
    for (int i = 0; i < n; i++) {
        lots[i][0] = c[i];
        lots[i][1] = d[i];
        lots[i][2] = r[i];
    }
    qsort(lots, n, sizeof(*lots), by_cut);
    size_of_heap = 0;
    long long total = 0;
    int kept = 0;
    for (int i = 0; i < n; i++) {
        total += lots[i][1];
        kept++;
        if (lots[i][2] == 0) heap_push(lots[i][1]);
        while (total > lots[i][0]) {
            if (size_of_heap == 0) {
                free(lots);
                return -1;
            }
            total -= heap_pop();
            kept--;
        }
    }
    free(lots);
    return kept;
}

int main(void) {
    static int d[40005], c[40005], r[40005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &d[i]);
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    for (int i = 0; i < n; i++) scanf("%d", &r[i]);
    printf("%d\n", most_sold(n, d, c, r));
    return 0;
}
