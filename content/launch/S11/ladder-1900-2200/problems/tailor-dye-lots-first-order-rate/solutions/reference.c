#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long a, b; } Line;
static Line* hull_[17];
static int* end_[17];
static int* ptr_[17];
static int by_slope(const void* x, const void* y) {
    const Line* u = (const Line*)x;
    const Line* v = (const Line*)y;
    if (u->a != v->a) return u->a > v->a ? -1 : 1;
    return u->b < v->b ? -1 : u->b > v->b;
}
static void build(int k, int node, const Line* lines, Line* work) {
    int width = 1 << k, start = node * width;
    memcpy(work, lines + start, width * sizeof(Line));
    qsort(work, width, sizeof(Line), by_slope);
    Line* h = hull_[k];
    int size = start;
    for (int i = 0; i < width; i++) {
        Line l = work[i];
        if (size > start && h[size - 1].a == l.a) continue;
        while (size - start > 1) {
            Line u = h[size - 2], v = h[size - 1];
            if ((l.b - u.b) * (u.a - v.a) <= (v.b - u.b) * (u.a - l.a)) size--;
            else break;
        }
        h[size++] = l;
    }
    end_[k][node] = size;
    ptr_[k][node] = start;
}
long long min_dye_cost(int n, int K, int F, const int* m, const int* r) {
    for (int k = 0; k < 17; k++) {
        hull_[k] = (Line*)malloc(n * sizeof(Line));
        end_[k] = (int*)calloc((n >> k) + 1, sizeof(int));
        ptr_[k] = (int*)calloc((n >> k) + 1, sizeof(int));
    }
    Line* lines = (Line*)malloc(n * sizeof(Line));
    Line* work = (Line*)malloc(n * sizeof(Line));
    long long* dp = (long long*)calloc(n + 1, sizeof(long long));
    long long total = 0;
    for (int i = 1; i <= n; i++) {
        int j = i - 1;
        lines[j].a = r[j];
        lines[j].b = dp[j] - (long long)r[j] * total;
        for (int k = 0; k < 17 && i % (1 << k) == 0; k++) build(k, (i >> k) - 1, lines, work);
        total += m[j];
        int lo = i - K > 0 ? i - K : 0;
        long long best = 1000000000000000000LL;
        while (lo < i) {
            int k = 0;
            while (k + 1 < 17 && lo % (2 << k) == 0 && lo + (2 << k) <= i) k++;
            int node = lo >> k;
            Line* h = hull_[k];
            int p = ptr_[k][node];
            while (p + 1 < end_[k][node] && h[p + 1].a * total + h[p + 1].b <= h[p].a * total + h[p].b) p++;
            ptr_[k][node] = p;
            long long value = h[p].a * total + h[p].b;
            if (value < best) best = value;
            lo += 1 << k;
        }
        dp[i] = best + F;
    }
    long long answer = dp[n];
    for (int k = 0; k < 17; k++) {
        free(hull_[k]);
        free(end_[k]);
        free(ptr_[k]);
    }
    free(lines); free(work); free(dp);
    return answer;
}

int main(void) {
    int n, K, F;
    if (scanf("%d %d %d", &n, &K, &F) != 3) return 0;
    int* m = (int*)malloc(n * sizeof(int));
    int* r = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &m[i], &r[i]);
    printf("%lld\n", min_dye_cost(n, K, F, m, r));
    free(m); free(r);
    return 0;
}
