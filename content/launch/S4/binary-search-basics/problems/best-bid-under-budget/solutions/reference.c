#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int k = 0; k < q; k++) {
        int x;
        scanf("%d", &x);
        int lo = 0, hi = n - 1, best = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] <= x) {
                best = a[mid]; /* affordable: keep it, then try to the right */
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        printf("%d\n", best);
    }
    free(a);
    return 0;
}
