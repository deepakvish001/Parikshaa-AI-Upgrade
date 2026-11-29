#include <stdio.h>

static int a[100000];
static int cnt[100001]; /* a global array starts full of zeros */

/* Among the codes lo..hi that appear at least once, return the one with the smallest count
   (the smaller code on a tie), or -1 if none of them appears. */
int rarest_in_range(const int *a, int n, int lo, int hi) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n, lo, hi;
    if (scanf("%d %d %d", &n, &lo, &hi) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", rarest_in_range(a, n, lo, hi));
    return 0;
}
