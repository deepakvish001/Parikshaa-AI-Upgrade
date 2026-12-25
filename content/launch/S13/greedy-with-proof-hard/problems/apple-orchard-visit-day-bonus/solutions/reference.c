#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A min-heap in heap[1..size]. */
static void push(int* heap, int* size, int value) {
    int x = ++*size;
    while (x > 1 && heap[x / 2] > value) {
        heap[x] = heap[x / 2];
        x /= 2;
    }
    heap[x] = value;
}

static int pop(int* heap, int* size) {
    int top = heap[1], value = heap[(*size)--], x = 1;
    while (2 * x <= *size) {
        int child = 2 * x;
        if (child < *size && heap[child + 1] < heap[child]) child++;
        if (heap[child] >= value) break;
        heap[x] = heap[child];
        x = child;
    }
    heap[x] = value;
    return top;
}

/* b[t - 1] is the grant of day t; group i has last day d[i] and pays w[i]. Returns the income. */
long long best_season(int m, const int* b, int n, const int* d, const int* w) {
    int* head = (int*)malloc((m + 1) * sizeof(int));
    int* amount = (int*)calloc(m + 1, sizeof(int));
    int* after = (int*)malloc(n * sizeof(int));
    int* heap = (int*)malloc((n + m + 2) * sizeof(int));
    int size = 0, able = 0;
    long long income = 0;
    for (int t = 0; t <= m; t++) head[t] = -1;
    for (int i = 0; i < n; i++) {
        after[i] = head[d[i]];
        head[d[i]] = i;
        amount[d[i]]++;
    }
    for (int t = 1; t <= m; t++) {
        for (int i = head[t]; i >= 0; i = after[i]) {
            push(heap, &size, w[i]);
            income += w[i];
            if (size > t) income -= pop(heap, &size);
        }
    }
    size = 0;
    for (int t = m; t >= 1; t--) {
        able += amount[t];
        push(heap, &size, b[t - 1]);
        income += b[t - 1];
        if (size > able) income -= pop(heap, &size);
    }
    free(head);
    free(amount);
    free(after);
    free(heap);
    return income;
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* b = (int*)malloc(m * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int t = 0; t < m; t++) scanf("%d", &b[t]);
    for (int i = 0; i < n; i++) scanf("%d %d", &d[i], &w[i]);
    printf("%lld\n", best_season(m, b, n, d, w));
    free(b);
    free(d);
    free(w);
    return 0;
}
