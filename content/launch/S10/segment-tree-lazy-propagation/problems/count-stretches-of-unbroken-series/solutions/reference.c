#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long low_of[200005], add_of[200005];
static int ways[200005];

static void build(int node, int lo, int hi) {
    ways[node] = hi - lo + 1;
    low_of[node] = add_of[node] = 0;
    if (lo == hi) return;
    int mid = (lo + hi) / 2;
    build(2 * node, lo, mid);
    build(2 * node + 1, mid + 1, hi);
}

static void change(int node, int lo, int hi, int l, int r, long long v) {
    if (l <= lo && hi <= r) {
        add_of[node] += v;
        low_of[node] += v;
        return;
    }
    int mid = (lo + hi) / 2, a = 2 * node, b = a + 1;
    if (l <= mid) change(a, lo, mid, l, r, v);
    if (r > mid) change(b, mid + 1, hi, l, r, v);
    long long best = low_of[a] < low_of[b] ? low_of[a] : low_of[b];
    ways[node] = (low_of[a] == best ? ways[a] : 0) + (low_of[b] == best ? ways[b] : 0);
    low_of[node] = best + add_of[node];
}

static int compare(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}
/* series has n numbers. Returns how many stretches are complete lots. */
long long count_lots(int n, const int* series) {
    build(1, 1, n);
    int* value = (int*)calloc(n + 1, sizeof(int));
    int* tops = (int*)calloc(n + 1, sizeof(int));
    int* bottoms = (int*)calloc(n + 1, sizeof(int));
    int* sorted = (int*)malloc(n * sizeof(int));
    int* last_at = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) value[i] = sorted[i - 1] = series[i - 1];
    qsort(sorted, n, sizeof(int), compare);
    int up = 0, down = 0;
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        int v = value[r];
        int id = (int)((int*)bsearch(&v, sorted, n, sizeof(int), compare) - sorted);
        change(1, 1, n, last_at[id] + 1, r, -1);
        last_at[id] = r;
        while (up > 0 && value[tops[up - 1]] <= v) {
            int j = tops[--up];
            int left = up > 0 ? tops[up - 1] : 0;
            change(1, 1, n, left + 1, j, v - value[j]);
        }
        tops[up++] = r;
        while (down > 0 && value[bottoms[down - 1]] >= v) {
            int j = bottoms[--down];
            int left = down > 0 ? bottoms[down - 1] : 0;
            change(1, 1, n, left + 1, j, value[j] - v);
        }
        bottoms[down++] = r;
        total += ways[1];
    }
    free(value);
    free(tops);
    free(bottoms);
    free(sorted);
    free(last_at);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* series = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &series[i]);
    printf("%lld\n", count_lots(n, series));
    free(series);
    return 0;
}
