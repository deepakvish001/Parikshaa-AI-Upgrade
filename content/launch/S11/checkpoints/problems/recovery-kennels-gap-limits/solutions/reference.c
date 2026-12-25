#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A min-heap; the left side stores negated values. */
static void push(long long* h, int* size, long long value) {
    int i = (*size)++;
    while (i > 0 && h[(i - 1) / 2] > value) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = value;
}

static void pop(long long* h, int* size) {
    long long value = h[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && h[c + 1] < h[c]) c++;
        if (h[c] >= value) break;
        h[i] = h[c];
        i = c;
    }
    if (*size > 0) h[i] = value;
}

long long min_shift(int n, const long long* x, const long long* lo, const long long* hi) {
    long long* left = (long long*)malloc((2 * n + 2) * sizeof(long long));
    long long* right = (long long*)malloc((2 * n + 2) * sizeof(long long));
    int ls = 0, rs = 0;
    long long add_left = 0, add_right = 0, cost = 0;
    for (int i = 0; i < n; i++) {
        if (i > 0) add_left += lo[i - 1], add_right += hi[i - 1];
        long long p = x[i];
        if (ls > 0 && p < -left[0] + add_left) {
            long long top = -left[0] + add_left;
            pop(left, &ls);
            push(left, &ls, -(p - add_left));
            push(left, &ls, -(p - add_left));
            push(right, &rs, top - add_right);
            cost += top - p;
        } else if (rs > 0 && p > right[0] + add_right) {
            long long top = right[0] + add_right;
            pop(right, &rs);
            push(right, &rs, p - add_right);
            push(right, &rs, p - add_right);
            push(left, &ls, -(top - add_left));
            cost += p - top;
        } else {
            push(left, &ls, -(p - add_left));
            push(right, &rs, p - add_right);
        }
    }
    free(left);
    free(right);
    return cost;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* lo = (long long*)malloc(n * sizeof(long long));
    long long* hi = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    for (int i = 0; i + 1 < n; i++) scanf("%lld %lld", &lo[i], &hi[i]);
    printf("%lld\n", min_shift(n, x, lo, hi));
    free(x);
    free(lo);
    free(hi);
    return 0;
}
