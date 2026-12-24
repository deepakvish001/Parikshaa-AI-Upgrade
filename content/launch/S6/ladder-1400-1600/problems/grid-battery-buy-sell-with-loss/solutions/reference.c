#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void push(long long* h, int* n, long long x) {
    int i = (*n)++;
    while (i > 0 && h[(i - 1) / 2] > x) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = x;
}

static long long pop(long long* h, int* n) {
    long long top = h[0], last = h[--(*n)];
    int i = 0;
    while (2 * i + 1 < *n) {
        int c = 2 * i + 1;
        if (c + 1 < *n && h[c + 1] < h[c]) c++;
        if (h[c] >= last) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
    return top;
}
long long best_profit(long long f, int n, const long long* price) {
    long long* heap = (long long*)malloc((2 * n + 1) * sizeof(long long));
    int size = 0;
    long long profit = 0;
    for (int i = 0; i < n; i++) {
        long long p = price[i];
        if (size > 0 && heap[0] < p - f) {
            profit += p - f - pop(heap, &size);
            push(heap, &size, p - f);
        }
        push(heap, &size, p);
    }
    free(heap);
    return profit;
}

int main(void) {
    int n;
    long long f;
    if (scanf("%d %lld", &n, &f) != 2) return 0;
    long long* price = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &price[i]);
    printf("%lld\n", best_profit(f, n, price));
    return 0;
}
