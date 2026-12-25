#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long need, pay; } Client;

static int by_need(const void* a, const void* b) {
    long long x = ((const Client*)a)->need, y = ((const Client*)b)->need;
    return (x > y) - (x < y);
}

static void sink(long long* h, int size, int i) {
    while (2 * i + 1 < size) {
        int child = 2 * i + 1;
        if (child + 1 < size && h[child + 1] > h[child]) child++;
        if (h[i] >= h[child]) break;
        long long t = h[i]; h[i] = h[child]; h[child] = t;
        i = child;
    }
}

/* Return the smallest number of orders, or -1. */
int fewest_orders(int n, long long money, long long target, const long long* need, const long long* pay) {
    Client* order = (Client*)malloc(n * sizeof(Client));
    long long* heap = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) { order[i].need = need[i]; order[i].pay = pay[i]; }
    qsort(order, n, sizeof(Client), by_need);
    int size = 0, nxt = 0, done = 0;
    while (money < target) {
        while (nxt < n && order[nxt].need <= money) {
            int i = size++;
            long long v = order[nxt++].pay;
            while (i > 0 && heap[(i - 1) / 2] < v) { heap[i] = heap[(i - 1) / 2]; i = (i - 1) / 2; }
            heap[i] = v;
        }
        if (size == 0) { done = -1; break; }
        long long best = heap[0];
        money += best;
        done++;
        if (best > 1) heap[0] = best / 2;
        else heap[0] = heap[--size];
        sink(heap, size, 0);
    }
    free(order);
    free(heap);
    return done;
}

int main(void) {
    int n;
    long long money, target;
    if (scanf("%d %lld %lld", &n, &money, &target) != 3) return 0;
    long long* need = (long long*)malloc(n * sizeof(long long));
    long long* pay = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &need[i], &pay[i]);
    printf("%d\n", fewest_orders(n, money, target, need, pay));
    free(need);
    free(pay);
    return 0;
}
