#include <stdio.h>
#include <stdlib.h>

/* The shortest run l..r with max(h[l..r]) - min(h[l..r]) >= d, or -1.
   Two pointers with two int array deques (head and tail): hi keeps indices with falling heights
   (front = highest), lo keeps indices with rising heights (front = lowest). */
int shortest_steep(const long long *h, int n, long long d) {
    int *hi = (int *)malloc(sizeof(int) * n);
    int *lo = (int *)malloc(sizeof(int) * n);
    int hh = 0, ht = 0, lh = 0, lt = 0, best = -1, l = 0;
    for (int r = 0; r < n; r++) {
        while (ht > hh && h[hi[ht - 1]] <= h[r]) ht--;
        hi[ht++] = r;
        while (lt > lh && h[lo[lt - 1]] >= h[r]) lt--;
        lo[lt++] = r;
        while (l <= r && h[hi[hh]] - h[lo[lh]] >= d) {
            if (best == -1 || r - l + 1 < best) best = r - l + 1;
            if (hi[hh] == l) hh++;
            if (lo[lh] == l) lh++;
            l++;
        }
    }
    free(hi);
    free(lo);
    return best;
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long *h = (long long *)malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++) scanf("%lld", &h[i]);
    printf("%d\n", shortest_steep(h, n, d));
    free(h);
    return 0;
}
