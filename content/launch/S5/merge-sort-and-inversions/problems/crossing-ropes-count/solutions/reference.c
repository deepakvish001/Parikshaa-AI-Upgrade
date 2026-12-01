#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *tmp; /* one shared buffer for every merge */

/* Sort a[lo..hi] and return the inversions inside it (pairs i < j with a[i] > a[j]). */
long long sort_count(int *a, int lo, int hi) {
    if (lo >= hi) return 0;
    int mid = lo + (hi - lo) / 2;
    long long inv = sort_count(a, lo, mid) + sort_count(a, mid + 1, hi);
    int i = lo, j = mid + 1, w = lo;
    while (i <= mid && j <= hi) {
        if (a[i] <= a[j]) tmp[w++] = a[i++];
        else {
            inv += mid - i + 1;
            tmp[w++] = a[j++];
        }
    }
    while (i <= mid) tmp[w++] = a[i++];
    while (j <= hi) tmp[w++] = a[j++];
    for (w = lo; w <= hi; w++) a[w] = tmp[w];
    return inv;
}

/* Ropes i < j cross exactly when p[i] > p[j]: count the inversions on a copy. */
long long count_crossings(const int *p, int n) {
    int *b = malloc(sizeof(int) * n);
    memcpy(b, p, sizeof(int) * n);
    tmp = malloc(sizeof(int) * n);
    long long ans = sort_count(b, 0, n - 1);
    free(b);
    free(tmp);
    return ans;
}

/* Change in the crossing count when the right ends of ropes x and y (0-based) are swapped. */
long long swap_delta(const int *p, int x, int y) {
    if (x == y) return 0;
    if (x > y) { int t = x; x = y; y = t; }
    int u = p[x], v = p[y];
    int sign = (u < v) ? 1 : -1;
    int lo = u < v ? u : v, hi = u < v ? v : u;
    long long c = 0;
    for (int z = x + 1; z < y; z++)
        if (lo < p[z] && p[z] < hi) c++;
    return sign * (1 + 2 * c);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *p = malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    long long total = count_crossings(p, n);
    printf("%lld\n", total);
    while (q--) {
        int x, y;
        scanf("%d %d", &x, &y);
        x--, y--;
        total += swap_delta(p, x, y);
        int t = p[x]; p[x] = p[y]; p[y] = t;
        printf("%lld\n", total);
    }
    free(p);
    return 0;
}
