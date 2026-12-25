#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int *A, *S, *T, *W;
static long long* total;

static int by_level(const void* x, const void* y) {
    int i = *(const int*)x, j = *(const int*)y;
    return A[i] != A[j] ? A[i] - A[j] : i - j;
}
static int by_int(const void* x, const void* y) { return *(const int*)x - *(const int*)y; }

static void solve(int lo, int hi) {
    if (hi - lo == 1) return;
    int mid = (lo + hi) / 2;
    solve(lo, mid);
    int* order = (int*)malloc((hi - lo) * sizeof(int));
    for (int i = lo; i < hi; i++) order[i - lo] = i;
    qsort(order, mid - lo, sizeof(int), by_level);
    qsort(order + mid - lo, hi - mid, sizeof(int), by_level);
    int count = hi - mid, size = 1;
    while (size < count) size *= 2;
    int* points = (int*)malloc(size * sizeof(int));
    memcpy(points, T + mid, count * sizeof(int));
    qsort(points, count, sizeof(int), by_int);
    for (int i = count; i < size; i++) points[i] = points[count - 1];
    long long* slope = (long long*)calloc(2 * size, sizeof(long long));
    long long* height = (long long*)malloc(2 * size * sizeof(long long));
    for (int i = 0; i < 2 * size; i++) height[i] = -(1LL << 60);
    int p = 0;
    for (int q = mid - lo; q < hi - lo; q++) {
        int i = order[q];
        for (; p < mid - lo && A[order[p]] <= A[i]; p++) {
            long long m = S[order[p]], c = total[order[p]];
            for (int node = 1, begin = 0, half = size / 2;; half /= 2) {
                long long at = points[begin + half];
                if (m * at + c > slope[node] * at + height[node]) {
                    long long keep_m = slope[node], keep_c = height[node];
                    slope[node] = m;
                    height[node] = c;
                    m = keep_m;
                    c = keep_c;
                }
                if (!half) break;
                if (m > slope[node]) node = 2 * node + 1, begin += half;
                else node = 2 * node;
            }
        }
        int* found = (int*)bsearch(&T[i], points, count, sizeof(int), by_int);
        long long gain = 0;
        for (int node = size + (int)(found - points); node; node /= 2) {
            long long value = slope[node] * T[i] + height[node];
            if (value > gain) gain = value;
        }
        if (W[i] + gain > total[i]) total[i] = W[i] + gain;
    }
    free(order); free(points); free(slope); free(height);
    solve(mid, hi);
}
/* a, s, t, w: level, authority, length and own value of each judgment, in date order. */
long long strongest_line(int n, const int* a, const int* s, const int* t, const int* w) {
    A = a;
    S = s;
    T = t;
    W = w;
    total = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) total[i] = w[i];
    solve(0, n);
    long long best = total[0];
    for (int i = 1; i < n; i++)
        if (total[i] > best) best = total[i];
    free(total);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* s = (int*)malloc(n * sizeof(int));
    int* t = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d %d", &a[i], &s[i], &t[i], &w[i]);
    printf("%lld\n", strongest_line(n, a, s, t, w));
    free(a); free(s); free(t); free(w);
    return 0;
}
