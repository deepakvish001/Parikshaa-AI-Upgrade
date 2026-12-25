#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* min-heap of long long */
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

/* lo[i] <= h[i + 1] - h[i] <= hi[i] (0-indexed). Fills h and returns the work. */
long long bed_plan(int n, const int* a, const int* lo, const int* hi, long long* h) {
    long long* left = (long long*)malloc((2 * n + 2) * sizeof(long long));
    long long* right = (long long*)malloc((2 * n + 2) * sizeof(long long));
    long long* best = (long long*)malloc(n * sizeof(long long));
    int size_left = 0, size_right = 0;
    long long shift_left = 0, shift_right = 0, work = 0;
    for (int i = n - 1; i >= 0; i--) {
        if (i < n - 1) {
            shift_left -= hi[i];
            shift_right -= lo[i];
        }
        long long x = a[i];
        if (size_left > 0 && x < shift_left - left[0]) {
            long long top = shift_left - left[0];
            work += top - x;
            replace_top(left, size_left, shift_left - x);
            push(left, size_left++, shift_left - x);
            push(right, size_right++, top - shift_right);
        } else if (size_right > 0 && x > right[0] + shift_right) {
            long long top = right[0] + shift_right;
            work += x - top;
            replace_top(right, size_right, x - shift_right);
            push(right, size_right++, x - shift_right);
            push(left, size_left++, shift_left - top);
        } else {
            push(left, size_left++, shift_left - x);
            push(right, size_right++, x - shift_right);
        }
        best[i] = shift_left - left[0];
    }
    h[0] = best[0];
    for (int i = 1; i < n; i++) {
        long long v = best[i];
        if (v < h[i - 1] + lo[i - 1]) v = h[i - 1] + lo[i - 1];
        if (v > h[i - 1] + hi[i - 1]) v = h[i - 1] + hi[i - 1];
        h[i] = v;
    }
    free(left);
    free(right);
    free(best);
    return work;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* lo = (int*)malloc(n * sizeof(int));
    int* hi = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &lo[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d", &hi[i]);
    long long* h = (long long*)malloc(n * sizeof(long long));
    printf("%lld\n", bed_plan(n, a, lo, hi, h));
    for (int i = 0; i < n; i++) printf("%lld%c", h[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
