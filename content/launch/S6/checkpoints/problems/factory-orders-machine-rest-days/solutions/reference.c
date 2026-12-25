#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long d, v; } Order;
static int by_day(const void* a, const void* b) {
    long long x = ((const Order*)a)->d, y = ((const Order*)b)->d;
    return (x > y) - (x < y);
}
/* order i has last day d[i] and pay v[i]. Returns the largest total pay. */
long long best_profit(int n, long long p, const long long* d, const long long* v) {
    Order* o = (Order*)malloc(n * sizeof(Order));
    long long* heap = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i < n; i++) { o[i].d = d[i]; o[i].v = v[i]; }
    qsort(o, n, sizeof(Order), by_day);
    int size = 0;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int at = size++;
        while (at > 0 && heap[(at - 1) / 2] > o[i].v) { heap[at] = heap[(at - 1) / 2]; at = (at - 1) / 2; }
        heap[at] = o[i].v;
        total += o[i].v;
        if (size > o[i].d - o[i].d / p) {
            total -= heap[0];
            long long last = heap[--size];
            int k = 0;
            while (2 * k + 1 < size) {
                int c = 2 * k + 1;
                if (c + 1 < size && heap[c + 1] < heap[c]) c++;
                if (heap[c] >= last) break;
                heap[k] = heap[c];
                k = c;
            }
            heap[k] = last;
        }
    }
    free(o);
    free(heap);
    return total;
}

int main(void) {
    int n;
    long long p;
    if (scanf("%d %lld", &n, &p) != 2) return 0;
    long long* d = (long long*)malloc(n * sizeof(long long));
    long long* v = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &d[i], &v[i]);
    printf("%lld\n", best_profit(n, p, d, v));
    return 0;
}
