#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long* a; int size; } Heap;

static void heap_push(Heap* h, long long v) {
    int i = h->size++;
    while (i > 0 && h->a[(i - 1) / 2] > v) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i] = v;
}

static void heap_pop(Heap* h) {
    long long v = h->a[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {
        int c = 2 * i + 1;
        if (c + 1 < h->size && h->a[c + 1] < h->a[c]) c++;
        if (h->a[c] >= v) break;
        h->a[i] = h->a[c];
        i = c;
    }
    h->a[i] = v;
}

static int compare_keys(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}
int fewest_halls(int n, int k, const int* start, const int* end, const int* fixed) {
    long long* order = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) order[i] = ((long long)start[i] << 20) | i;
    qsort(order, n, sizeof(long long), compare_keys);
    Heap running = {(long long*)malloc(n * sizeof(long long)), 0};
    Heap droppable = {(long long*)malloc(n * sizeof(long long)), 0};
    char* dropped = (char*)malloc(n);
    int low = 0, high = n;
    while (low < high) {
        int halls = (low + high) / 2;
        int alive = 0, used = 0, ok = 1;
        running.size = 0;
        droppable.size = 0;
        memset(dropped, 0, n);
        for (int p = 0; p < n && ok; p++) {
            int s = (int)(order[p] >> 20);
            int i = (int)(order[p] & 0xFFFFF);
            while (running.size && (running.a[0] >> 20) <= s) {
                if (!dropped[running.a[0] & 0xFFFFF]) alive--;
                heap_pop(&running);
            }
            long long key = ((long long)end[i] << 20) | i;
            heap_push(&running, key);
            if (!fixed[i]) heap_push(&droppable, -key);
            alive++;
            if (alive > halls) {
                if (!droppable.size || ((-droppable.a[0]) >> 20) <= s || used == k) {
                    ok = 0;
                } else {
                    dropped[(-droppable.a[0]) & 0xFFFFF] = 1;
                    heap_pop(&droppable);
                    used++;
                    alive--;
                }
            }
        }
        if (ok) high = halls;
        else low = halls + 1;
    }
    free(order);
    free(running.a);
    free(droppable.a);
    free(dropped);
    return low;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* start = (int*)malloc(n * sizeof(int));
    int* end = (int*)malloc(n * sizeof(int));
    int* fixed = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &start[i], &end[i], &fixed[i]);
    printf("%d\n", fewest_halls(n, k, start, end, fixed));
    free(start);
    free(end);
    free(fixed);
    return 0;
}
