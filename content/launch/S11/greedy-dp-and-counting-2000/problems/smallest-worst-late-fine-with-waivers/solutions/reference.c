#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long last; int need; } Item;
static Item order[20005];
static int heap[20005];

static int by_last(const void* a, const void* b) {
    long long x = ((const Item*)a)->last, y = ((const Item*)b)->last;
    return (x > y) - (x < y);
}

static int waivers(int n, const int* t, const int* d, const int* w, long long limit) {
    for (int i = 0; i < n; i++) {
        order[i].last = d[i] + limit / w[i];
        order[i].need = t[i];
    }
    qsort(order, n, sizeof(Item), by_last);
    long long busy = 0;
    int size = 0, dropped = 0;
    for (int i = 0; i < n; i++) {
        int need = order[i].need, at = size++;
        busy += need;
        while (at > 0 && heap[(at - 1) / 2] < need) {
            heap[at] = heap[(at - 1) / 2];
            at = (at - 1) / 2;
        }
        heap[at] = need;
        if (busy > order[i].last) {
            busy -= heap[0];
            dropped++;
            int moved = heap[--size], p = 0;
            while (2 * p + 1 < size) {
                int c = 2 * p + 1;
                if (c + 1 < size && heap[c + 1] > heap[c]) c++;
                if (heap[c] <= moved) break;
                heap[p] = heap[c];
                p = c;
            }
            heap[p] = moved;
        }
    }
    return dropped;
}

/* Return the smallest possible largest fine after at most k waivers. */
long long smallest_worst_fine(int n, int k, const int* t, const int* d, const int* w) {
    long long sum = 0, rate = 0;
    for (int i = 0; i < n; i++) {
        sum += t[i];
        if (w[i] > rate) rate = w[i];
    }
    long long low = 0, high = rate * sum;
    while (low < high) {
        long long mid = (low + high) / 2;
        if (waivers(n, t, d, w, mid) <= k) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &d[i], &w[i]);
    printf("%lld\n", smallest_worst_fine(n, k, t, d, w));
    free(t);
    free(d);
    free(w);
    return 0;
}
