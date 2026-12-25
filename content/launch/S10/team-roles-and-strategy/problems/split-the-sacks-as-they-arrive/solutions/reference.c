#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int ka[30005], kb[30005];
static int by_ratio(const void* x, const void* y) {
    int i = *(const int*)x;
    int j = *(const int*)y;
    int left = ka[i] * kb[j], right = ka[j] * kb[i];
    return (left > right) - (left < right);
}

/* a[i], b[i]: minutes of the two members for lot i+1. Writes the time after each arrival as p[i]/q[i]. */
void split_times(int n, const int* a, const int* b, long long* p, long long* q) {
    static int order[30005], rank_of[30005];
    static long long tree_a[30005], tree_b[30005];
    for (int i = 0; i < n; i++) {
        order[i] = i;
        ka[i] = a[i];
        kb[i] = b[i];
    }
    qsort(order, n, sizeof(int), by_ratio);
    for (int k = 0; k < n; k++) rank_of[order[k]] = k + 1;
    int top = 1;
    while (top * 2 <= n) top *= 2;
    long long total_b = 0;
    for (int i = 0; i < n; i++) {
        for (int k = rank_of[i]; k <= n; k += k & -k) {
            tree_a[k] += a[i];
            tree_b[k] += b[i];
        }
        total_b += b[i];
        int pos = 0;
        long long first = 0, second = 0;
        for (int step = top; step > 0; step /= 2) {
            if (pos + step <= n && first + second + tree_a[pos + step] + tree_b[pos + step] < total_b) {
                pos += step;
                first += tree_a[pos];
                second += tree_b[pos];
            }
        }
        int j = order[pos];
        long long top_part = first * b[j] + a[j] * (total_b - second);
        long long bottom = a[j] + b[j];
        long long x = top_part, y = bottom;
        while (y != 0) {
            long long rest = x % y;
            x = y;
            y = rest;
        }
        p[i] = top_part / x;
        q[i] = bottom / x;
    }
}

int main(void) {
    static int a[30005], b[30005];
    static long long p[30005], q[30005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    split_times(n, a, b, p, q);
    for (int i = 0; i < n; i++) printf("%lld %lld\n", p[i], q[i]);
    return 0;
}
