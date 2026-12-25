#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* min-heap of long long; a left heap stores negated values */
static void push(long long* heap, int size, long long value) {
    int i = size;
    while (i > 0 && heap[(i - 1) / 2] > value) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = value;
}

static void replace_top(long long* heap, int size, long long value) {
    int i = 0;
    while (2 * i + 1 < size) {
        int c = 2 * i + 1;
        if (c + 1 < size && heap[c + 1] < heap[c]) c++;
        if (heap[c] >= value) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = value;
}

static long long cost_with_first(int n, const int* a, const int* g, long long t, long long* left, long long* right) {
    for (int i = 0; i < n; i++) {
        left[i] = -t;
        right[i] = t;
    }
    int size_left = n, size_right = n;
    long long widen = 0, base = llabs(t - a[0]);
    for (int i = 1; i < n; i++) {
        widen += g[i - 1];
        long long x = a[i], low = -left[0] - widen, high = right[0] + widen;
        if (x < low) {
            base += low - x;
            replace_top(left, size_left, -(x + widen));
            push(left, size_left++, -(x + widen));
            push(right, size_right++, low - widen);
        } else if (x > high) {
            base += x - high;
            replace_top(right, size_right, x - widen);
            push(right, size_right++, x - widen);
            push(left, size_left++, -(high + widen));
        } else {
            push(left, size_left++, -(x + widen));
            push(right, size_right++, x - widen);
        }
    }
    long long y = -left[0] - widen;
    if (y < t - g[n - 1]) y = t - g[n - 1];
    if (y > t + g[n - 1]) y = t + g[n - 1];
    for (int i = 0; i < size_left; i++)
        if (-left[i] - widen > y) base += -left[i] - widen - y;
    for (int i = 0; i < size_right; i++)
        if (right[i] + widen < y) base += y - right[i] - widen;
    return base;
}

/* |h[i] - h[i + 1]| <= g[i], and g[n - 1] is for the last and first plot. Returns the cost. */
long long ring_cost(int n, const int* a, const int* g) {
    long long* left = (long long*)malloc(3 * n * sizeof(long long));
    long long* right = (long long*)malloc(3 * n * sizeof(long long));
    long long lo = a[0], hi = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < lo) lo = a[i];
        if (a[i] > hi) hi = a[i];
    }
    while (lo < hi) {
        long long mid = (lo + hi) / 2;
        if (cost_with_first(n, a, g, mid, left, right) <= cost_with_first(n, a, g, mid + 1, left, right))
            hi = mid;
        else
            lo = mid + 1;
    }
    long long answer = cost_with_first(n, a, g, lo, left, right);
    free(left);
    free(right);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* g = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &g[i]);
    printf("%lld\n", ring_cost(n, a, g));
    return 0;
}
