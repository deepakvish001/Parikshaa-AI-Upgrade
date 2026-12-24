#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_start(const void* a, const void* b) {
    return ((const int*)a)[0] - ((const int*)b)[0];
}

static void push(int* heap, int* size, int value) {
    int at = (*size)++;
    while (at > 0 && heap[(at - 1) / 2] > value) {
        heap[at] = heap[(at - 1) / 2];
        at = (at - 1) / 2;
    }
    heap[at] = value;
}

static int pop(int* heap, int* size) {
    int top = heap[0], value = heap[--(*size)], at = 0;
    while (2 * at + 1 < *size) {
        int child = 2 * at + 1;
        if (child + 1 < *size && heap[child + 1] < heap[child]) child++;
        if (heap[child] >= value) break;
        heap[at] = heap[child];
        at = child;
    }
    heap[at] = value;
    return top;
}

/* orders holds n pairs s, e. Returns how many can be made with m lenses a day. */
int most_orders(int (*orders)[2], int n, int m) {
    qsort(orders, n, sizeof(orders[0]), by_start);
    int* waiting = (int*)malloc(n * sizeof(int));
    int size = 0, made = 0, day = 0, i = 0;
    while (i < n || size > 0) {
        if (size == 0) day = orders[i][0];
        while (i < n && orders[i][0] <= day) push(waiting, &size, orders[i++][1]);
        int slots = m;
        while (size > 0 && slots > 0) {
            if (pop(waiting, &size) >= day) {
                made++;
                slots--;
            }
        }
        day++;
    }
    free(waiting);
    return made;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int (*orders)[2] = malloc(n * sizeof(*orders));
    for (int i = 0; i < n; i++) scanf("%d %d", &orders[i][0], &orders[i][1]);
    printf("%d\n", most_orders(orders, n, m));
    free(orders);
    return 0;
}
