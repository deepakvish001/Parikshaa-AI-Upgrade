#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int cost, left;
} Offer;

static Offer heap[40005];
static int heap_size = 0;

static void heap_push(Offer o) {
    int i = heap_size++;
    while (i > 0 && heap[(i - 1) / 2].cost > o.cost) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = o;
}

static void heap_pop(void) {
    Offer last = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int child = 2 * i + 1;
        if (child + 1 < heap_size && heap[child + 1].cost < heap[child].cost) child++;
        if (heap[child].cost >= last.cost) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
}

/* need[i], stock[i], price[i] describe day i. Return the smallest cost, or -1. */
long long cheapest_supply(int n, const int* need, const int* stock, const int* price) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        heap_push((Offer){price[i], stock[i]});
        int want = need[i];
        while (want > 0 && heap_size > 0) {
            int take = want < heap[0].left ? want : heap[0].left;
            total += (long long)take * heap[0].cost;
            want -= take;
            heap[0].left -= take;
            if (heap[0].left == 0) heap_pop();
        }
        if (want > 0) return -1;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* need = (int*)malloc(n * sizeof(int));
    int* stock = (int*)malloc(n * sizeof(int));
    int* price = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &need[i], &stock[i], &price[i]);
    printf("%lld\n", cheapest_supply(n, need, stock, price));
    return 0;
}
