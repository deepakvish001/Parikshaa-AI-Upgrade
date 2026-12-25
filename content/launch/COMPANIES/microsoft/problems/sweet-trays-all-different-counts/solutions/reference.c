#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int price, count; } Tray;
static int by_count(const void* a, const void* b) {
    int x = ((const Tray*)a)->count, y = ((const Tray*)b)->count;
    return (x < y) - (x > y);
}
static void push(Tray* h, int* size, Tray t) {
    int i = (*size)++;
    while (i > 0 && h[(i - 1) / 2].price < t.price) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = t;
}
static Tray pop(Tray* h, int* size) {
    Tray top = h[0], last = h[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && h[c + 1].price > h[c].price) c++;
        if (h[c].price <= last.price) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
    return top;
}
/* count[i] pieces worth price[i] each. Returns the smallest total value that must be taken out. */
long long least_loss(int n, const int* count, const int* price) {
    Tray* order = (Tray*)malloc(n * sizeof(Tray));
    Tray* heap = (Tray*)malloc(n * sizeof(Tray));
    for (int i = 0; i < n; i++) {
        order[i].price = price[i];
        order[i].count = count[i];
    }
    qsort(order, n, sizeof(Tray), by_count);
    long long lost = 0;
    int size = 0, at = 0, level = order[0].count;
    while (level > 0 && (at < n || size > 0)) {
        if (size == 0 && order[at].count < level) level = order[at].count;
        while (at < n && order[at].count >= level) push(heap, &size, order[at++]);
        Tray top = pop(heap, &size);
        lost += (long long)top.price * (top.count - level);
        level--;
    }
    for (int i = 0; i < size; i++) lost += (long long)heap[i].price * heap[i].count;
    for (; at < n; at++) lost += (long long)order[at].price * order[at].count;
    free(order);
    free(heap);
    return lost;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* count = (int*)malloc(n * sizeof(int));
    int* price = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &count[i]);
    for (int i = 0; i < n; i++) scanf("%d", &price[i]);
    printf("%lld\n", least_loss(n, count, price));
    free(count);
    free(price);
    return 0;
}
