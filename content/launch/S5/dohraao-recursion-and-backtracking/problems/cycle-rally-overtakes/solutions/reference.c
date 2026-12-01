#include <stdio.h>
#include <stdlib.h>

long long* buf; /* shared buffer for merging */

/* Sorts f[lo..hi) and returns the pairs i < j with f[i] > f[j]. */
long long sort_count(long long* f, int lo, int hi) {
    if (hi - lo == 1) return 0;
    int mid = (lo + hi) / 2;
    long long left = sort_count(f, lo, mid);
    long long right = sort_count(f, mid, hi);
    int i = lo, j = mid, k = lo;
    long long cross = 0; /* up to about 5 * 10^9: long long */
    while (i < mid && j < hi) {
        if (f[i] <= f[j]) buf[k++] = f[i++]; /* equal finish: not an overtake */
        else {
            buf[k++] = f[j++];
            cross += mid - i;
        }
    }
    while (i < mid) buf[k++] = f[i++];
    while (j < hi) buf[k++] = f[j++];
    for (int t = lo; t < hi; t++) f[t] = buf[t];
    return left + right + cross;
}

int main(void) {
    int n;
    long long g, dist;
    if (scanf("%d %lld %lld", &n, &g, &dist) != 3) return 0;
    long long* f = malloc(sizeof(long long) * n);
    buf = malloc(sizeof(long long) * n);
    for (int k = 0; k < n; k++) {
        long long p;
        scanf("%lld", &p);
        f[k] = k * g + dist * p; /* start k * g, then dist km at p seconds per km */
    }
    printf("%lld\n", sort_count(f, 0, n));
    free(f);
    free(buf);
    return 0;
}
