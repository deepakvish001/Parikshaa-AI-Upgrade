#include <stdio.h>

static int a[200000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* l = the first index with a[l] > a[l + 1]; none means already non-decreasing. */
    int l = 0;
    while (l + 1 < n && a[l] <= a[l + 1]) l++;
    if (l == n - 1) {
        printf("0 0\n");
        return 0;
    }
    /* r = the last index with a[r - 1] > a[r]. */
    int r = n - 1;
    while (a[r - 1] <= a[r]) r--;
    int lo = a[l], hi = a[l];
    for (int i = l; i <= r; i++) {
        if (a[i] < lo) lo = a[i];
        if (a[i] > hi) hi = a[i];
    }
    while (l > 0 && a[l - 1] > lo) l--;
    while (r < n - 1 && a[r + 1] < hi) r++;
    printf("%d %d\n", l + 1, r + 1);
    return 0;
}
