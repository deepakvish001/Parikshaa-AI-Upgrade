#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long *xs, *ys, best_p = 0, best_q = 1;

static int chain(int lo, int hi, int side, int* hull) {
    int size = 0;
    for (int k = lo; k <= hi; k++) {
        while (size > 1) {
            int i = hull[size - 2], j = hull[size - 1];
            if (((xs[j] - xs[i]) * (ys[k] - ys[i]) - (ys[j] - ys[i]) * (xs[k] - xs[i])) * side < 0) break;
            size--;
        }
        hull[size++] = k;
    }
    return size;
}

static void solve(int lo, int hi) {
    if (lo == hi) return;
    int mid = (lo + hi) / 2;
    solve(lo, mid);
    solve(mid + 1, hi);
    int* left = (int*)malloc((mid - lo + 1) * sizeof(int));
    int* right = (int*)malloc((hi - mid) * sizeof(int));
    int i = chain(lo, mid, -1, left) - 1, end = chain(mid + 1, hi, 1, right) - 1, j = 0;
    while (1) {
        long long y = ys[right[j]] - ys[left[i]];
        if (y > 0) {
            long long x = xs[right[j]] - xs[left[i]];
            if ((__int128)y * y * best_q > (__int128)best_p * x) best_p = y * y, best_q = x;
        }
        if (i == 0 && j == end) break;
        if (i == 0) {
            j++;
        } else if (j == end) {
            i--;
        } else {
            int r = right[j], s = right[j + 1], l = left[i], m = left[i - 1];
            if ((ys[s] - ys[r]) * (xs[l] - xs[m]) >= (ys[l] - ys[m]) * (xs[s] - xs[r])) j++;
            else i--;
        }
    }
    free(left);
    free(right);
}

/* Writes the largest score as *p / *q in lowest terms. */
void clearest_run(const int* a, const int* v, int n, long long* p, long long* q) {
    xs = (long long*)calloc(n + 1, sizeof(long long));
    ys = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        xs[i + 1] = xs[i] + v[i];
        ys[i + 1] = ys[i] + a[i];
    }
    solve(0, n);
    long long g = best_p, h = best_q;
    while (h) {
        long long t = g % h;
        g = h;
        h = t;
    }
    *p = best_p / g;
    *q = best_q / g;
    free(xs);
    free(ys);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    long long p, q;
    clearest_run(a, v, n, &p, &q);
    printf("%lld %lld\n", p, q);
    free(a);
    free(v);
    return 0;
}
