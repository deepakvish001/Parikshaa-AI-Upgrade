#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key, kilos;
} Order;

static void push(Order* h, int* size, Order x) {
    int at = (*size)++;
    while (at > 0 && h[(at - 1) / 2].key > x.key) {
        h[at] = h[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    h[at] = x;
}

static void pop(Order* h, int* size) {
    Order x = h[--(*size)];
    int at = 0;
    while (2 * at + 1 < *size) {
        int c = 2 * at + 1;
        if (c + 1 < *size && h[c + 1].key < h[c].key) c++;
        if (h[c].key >= x.key) break;
        h[at] = h[c];
        at = c;
    }
    h[at] = x;
}

/* kind[i] is 'B' or 'S'. Returns the total kilos still waiting at the end. */
long long unmatched_kilos(int n, const char* kind, const int* price, const int* kilos) {
    Order* heap[2];
    int size[2] = {0, 0};
    heap[0] = (Order*)malloc(n * sizeof(Order));
    heap[1] = (Order*)malloc(n * sizeof(Order));
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int own = kind[i] == 'B' ? 0 : 1, other = 1 - own;
        long long sign = own == 0 ? 1 : -1;
        long long left = kilos[i];
        while (left > 0 && size[other] > 0 && heap[other][0].key <= sign * price[i]) {
            long long traded = heap[other][0].kilos < left ? heap[other][0].kilos : left;
            left -= traded;
            total -= traded;
            heap[other][0].kilos -= traded;
            if (heap[other][0].kilos == 0) pop(heap[other], &size[other]);
        }
        total += left;
        if (left > 0) {
            Order x = {-sign * price[i], left};
            push(heap[own], &size[own], x);
        }
    }
    free(heap[0]);
    free(heap[1]);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char* kind = (char*)malloc(n + 1);
    int* price = (int*)malloc(n * sizeof(int));
    int* kilos = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf(" %c %d %d", &kind[i], &price[i], &kilos[i]);
    printf("%lld\n", unmatched_kilos(n, kind, price, kilos));
    free(kind);
    free(price);
    free(kilos);
    return 0;
}
