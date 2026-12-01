#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n, p;
    if (scanf("%d %d", &n, &p) != 2) return 0;
    int *h = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    qsort(h, (size_t)n, sizeof(int), cmp);
    int lo = 0, hi = h[n - 1] - h[0], ans = h[n - 1] - h[0];   /* with x = the whole spread, any p pairs work */
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        /* check: greedy from the lowest altitude, pair neighbours whose gap is at most mid */
        int cnt = 0;
        int i = 0;
        while (i + 1 < n && cnt < p) {
            if (h[i + 1] - h[i] <= mid) {
                cnt++;
                i += 2;
            } else {
                i++;
            }
        }
        if (cnt >= p) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%d\n", ans);
    free(h);
    return 0;
}
