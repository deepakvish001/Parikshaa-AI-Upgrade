#include <stdio.h>

static int a[100000];
static int cnt[100001]; /* a global array starts full of zeros */

/* Among codes lo..hi that appear at least once, return the one with the smallest count
   (the smaller code on a tie), or -1 if none of them appears. */
int rarest_in_range(const int *a, int n, int lo, int hi) {
    for (int i = 0; i < n; i++)
        if (a[i] <= hi) cnt[a[i]]++;
    int best = -1;
    for (int v = lo; v <= hi; v++)
        if (cnt[v] > 0 && (best == -1 || cnt[v] < cnt[best])) best = v;
    return best;
}

int main(void) {
    int n, lo, hi;
    if (scanf("%d %d %d", &n, &lo, &hi) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", rarest_in_range(a, n, lo, hi));
    return 0;
}
