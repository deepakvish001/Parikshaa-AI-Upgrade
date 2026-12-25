#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a min-heap; the max-heap side stores negated keys */
static void heap_push(long long* h, int* n, long long v) {
    int i = (*n)++;
    while (i > 0 && h[(i - 1) / 2] > v) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = v;
}

static long long heap_pop(long long* h, int* n) {
    long long top = h[0], v = h[--(*n)];
    int i = 0;
    while (2 * i + 1 < *n) {
        int c = 2 * i + 1;
        if (c + 1 < *n && h[c + 1] < h[c]) c++;
        if (h[c] >= v) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = v;
    return top;
}
/* Returns the smallest sum of |b_i - a_i| with -D <= b_{i+1} - b_i <= U. */
long long least_error(int n, const long long* a, long long U, long long D) {
    long long* low = (long long*)malloc((2 * (size_t)n + 4) * sizeof(long long));
    long long* high = (long long*)malloc((2 * (size_t)n + 4) * sizeof(long long));
    int nl = 0, nh = 0;
    heap_push(low, &nl, -a[0]);
    heap_push(high, &nh, a[0]);
    long long shift_low = 0, shift_high = 0, error = 0;
    for (int i = 1; i < n; i++) {
        long long x = a[i];
        shift_low -= D;
        shift_high += U;
        long long left = -low[0] + shift_low, right = high[0] + shift_high;
        if (x < left) {
            error += left - x;
            heap_push(low, &nl, -(x - shift_low));
            heap_push(low, &nl, -(x - shift_low));
            long long moved = -heap_pop(low, &nl) + shift_low;
            heap_push(high, &nh, moved - shift_high);
        } else if (x > right) {
            error += x - right;
            heap_push(high, &nh, x - shift_high);
            heap_push(high, &nh, x - shift_high);
            long long moved = heap_pop(high, &nh) + shift_high;
            heap_push(low, &nl, -(moved - shift_low));
        } else {
            heap_push(low, &nl, -(x - shift_low));
            heap_push(high, &nh, x - shift_high);
        }
    }
    free(low);
    free(high);
    return error;
}

int main(void) {
    int n;
    long long U, D;
    if (scanf("%d %lld %lld", &n, &U, &D) != 3) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", least_error(n, a, U, D));
    free(a);
    return 0;
}
