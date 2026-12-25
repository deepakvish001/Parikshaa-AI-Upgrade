#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A min-heap of numbers: cost * 1000000 + place, so equal costs are ordered by place. */
typedef struct {
    long long* a;
    int size;
} Heap;

static void heap_push(Heap* h, long long x) {
    int i = h->size++;
    while (i > 0 && h->a[(i - 1) / 2] > x) {
        h->a[i] = h->a[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h->a[i] = x;
}

static long long heap_pop(Heap* h) {
    long long top = h->a[0];
    long long last = h->a[--h->size];
    int i = 0;
    while (2 * i + 1 < h->size) {
        int child = 2 * i + 1;
        if (child + 1 < h->size && h->a[child + 1] < h->a[child]) child++;
        if (h->a[child] >= last) break;
        h->a[i] = h->a[child];
        i = child;
    }
    h->a[i] = last;
    return top;
}

/* Hire k people, each time the cheapest among the first c and the last c left. Return the total. */
long long hire_cost(const int* cost, int n, int k, int c) {
    Heap front = {(long long*)malloc((n + 1) * sizeof(long long)), 0};
    Heap back = {(long long*)malloc((n + 1) * sizeof(long long)), 0};
    int left = 0, right = n - 1;
    long long total = 0;
    for (int round = 0; round < k; round++) {
        while (front.size < c && left <= right) {
            heap_push(&front, cost[left] * 1000000LL + left);
            left++;
        }
        while (back.size < c && left <= right) {
            heap_push(&back, cost[right] * 1000000LL + right);
            right--;
        }
        if (front.size > 0 && (back.size == 0 || front.a[0] < back.a[0]))
            total += heap_pop(&front) / 1000000;
        else
            total += heap_pop(&back) / 1000000;
    }
    free(front.a);
    free(back.a);
    return total;
}

int main(void) {
    int n, k, c;
    if (scanf("%d %d %d", &n, &k, &c) != 3) return 0;
    int* cost = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &cost[i]);
    printf("%lld\n", hire_cost(cost, n, k, c));
    free(cost);
    return 0;
}
