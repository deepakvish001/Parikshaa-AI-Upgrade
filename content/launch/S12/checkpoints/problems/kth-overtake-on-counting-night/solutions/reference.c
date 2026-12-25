#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SCALE (1LL << 28)
static long long merge_count(long long* v, long long* t, int l, int r) {
    if (r - l < 2) return 0;
    int mid = (l + r) / 2;
    long long total = merge_count(v, t, l, mid) + merge_count(v, t, mid, r);
    int i = l, j = mid, o = l;
    while (i < mid && j < r) {
        if (v[i] < v[j]) t[o++] = v[i++];
        else { total += mid - i; t[o++] = v[j++]; }
    }
    while (i < mid) t[o++] = v[i++];
    while (j < r) t[o++] = v[j++];
    for (int x = l; x < r; x++) v[x] = t[x];
    return total;
}
static int by_value(const void* x, const void* y) {
    long long p = *(const long long*)x, q = *(const long long*)y;
    return (p > q) - (p < q);
}
/* Writes p and q of the k-th overtake and returns 1, or returns 0 when there is none. */
int kth_overtake(int n, const int* a, const int* b, long long k, long long* p, long long* out_q) {
    long long* lines = malloc(n * sizeof *lines);
    long long* v = malloc(n * sizeof *v);
    long long* t = malloc(n * sizeof *t);
    for (int i = 0; i < n; i++) lines[i] = a[i] * 100000LL + b[i];
    qsort(lines, n, sizeof *lines, by_value);
    long long same = 0, run = 1;
    for (int i = 1; i < n; i++) {
        run = lines[i] == lines[i - 1] ? run + 1 : 1;
        same += run - 1;
    }
    long long low = 1, high = 1000000 * SCALE;
    for (int i = 0; i < n; i++) v[i] = lines[i] / 100000 * SCALE + lines[i] % 100000 * high;
    if (merge_count(v, t, 0, n) - same < k) return 0;
    while (low < high) {
        long long mid = (low + high) / 2;
        for (int i = 0; i < n; i++) v[i] = lines[i] / 100000 * SCALE + lines[i] % 100000 * mid;
        if (merge_count(v, t, 0, n) - same >= k) high = mid;
        else low = mid + 1;
    }
    long long q = 1;
    while ((low % SCALE) * q % SCALE >= q) q++;
    *p = low / SCALE * q + (low % SCALE) * q / SCALE;
    *out_q = q;
    free(lines);
    free(v);
    free(t);
    return 1;
}

int main(void) {
    int n;
    long long k, p, q;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* a = malloc(n * sizeof *a);
    int* b = malloc(n * sizeof *b);
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &b[i]);
    if (kth_overtake(n, a, b, k, &p, &q)) printf("%lld %lld\n", p, q);
    else printf("-1\n");
    return 0;
}
