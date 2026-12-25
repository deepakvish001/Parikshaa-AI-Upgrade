#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const int *sort_x, *sort_y;

static int by_place(const void* s, const void* t) {
    int a = *(const int*)s, b = *(const int*)t;
    return sort_x[a] != sort_x[b] ? sort_x[a] - sort_x[b] : sort_y[a] - sort_y[b];
}

static int by_key(const void* s, const void* t) {
    long long a = *(const long long*)s, b = *(const long long*)t;
    return a < b ? -1 : a > b;
}

static int first_at_least(const long long* pre, int size, long long value) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pre[mid] >= value) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

/* The square of the smallest width is *p / *q in lowest terms. */
void narrowest_strip(int n, long long W, const int* x, const int* y, const int* g, long long* p, long long* q) {
    *p = 0;
    *q = 1;
    if (n == 1) return;
    int m = n * (n - 1) / 2, k = 0;
    int* at = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) at[i] = i;
    sort_x = x;
    sort_y = y;
    qsort(at, n, sizeof(int), by_place);
    int* first = (int*)malloc(m * sizeof(int));
    int* second = (int*)malloc(m * sizeof(int));
    long long* keys = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            long long dx = x[at[j]] - x[at[i]], dy = y[at[j]] - y[at[i]];
            /* two different slopes differ by more than 1/2^22, so this whole number sorts them exactly */
            long long slope = dx ? ((dy + 1001 * dx) << 22) / dx : 2002LL << 22;
            keys[k] = slope << 19 | k;
            first[k] = i;
            second[k++] = j;
        }
    }
    qsort(keys, m, sizeof(long long), by_key);
    int* order = (int*)malloc(n * sizeof(int));
    int* place = (int*)malloc(n * sizeof(int));
    long long* pre = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 0; i < n; i++) {
        order[i] = place[i] = i;
        pre[i + 1] = pre[i] + g[at[i]];
    }
    long long bp = 1, bq = 0;
    for (int e = 0; e < m; e++) {
        int i = first[keys[e] & 524287], j = second[keys[e] & 524287];
        int a = place[i], b = place[j]; /* b == a + 1 */
        long long xi = x[at[i]], yi = y[at[i]];
        long long dx = x[at[j]] - xi, dy = y[at[j]] - yi, length = dx * dx + dy * dy;
        int up = first_at_least(pre, n + 1, pre[a] + W);
        if (up <= n) {
            int o = at[order[up - 1]];
            long long area = dx * (y[o] - yi) - dy * (x[o] - xi);
            if (area * area * bq < bp * length) bp = area * area, bq = length;
        }
        int down = first_at_least(pre, n + 1, pre[b + 1] - W + 1) - 1;
        if (down >= 0) {
            int o = at[order[down]];
            long long area = dx * (y[o] - yi) - dy * (x[o] - xi);
            if (area * area * bq < bp * length) bp = area * area, bq = length;
        }
        order[a] = j;
        order[b] = i;
        place[i] = b;
        place[j] = a;
        pre[b] = pre[a] + g[at[j]];
    }
    long long d = bp, r = bq;
    while (r) {
        long long t = d % r;
        d = r;
        r = t;
    }
    *p = bp / d;
    *q = bq / d;
    free(at);
    free(first);
    free(second);
    free(keys);
    free(order);
    free(place);
    free(pre);
}

int main(void) {
    int n;
    long long W, p, q;
    if (scanf("%d %lld", &n, &W) != 2) return 0;
    int* x = (int*)malloc(n * sizeof(int));
    int* y = (int*)malloc(n * sizeof(int));
    int* g = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &x[i], &y[i], &g[i]);
    narrowest_strip(n, W, x, y, g, &p, &q);
    printf("%lld %lld\n", p, q);
    free(x);
    free(y);
    free(g);
    return 0;
}
