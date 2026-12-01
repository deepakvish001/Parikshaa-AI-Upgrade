#include <stdio.h>

static int a[50000];

/* C has no references: lo and hi are pointers to the caller's variables. */
void min_max(const int *a, int n, int *lo, int *hi) {
    *lo = a[0];
    *hi = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] < *lo) *lo = a[i];
        if (a[i] > *hi) *hi = a[i];
    }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%d", &a[i]);
        int lo = 0, hi = 0;
        min_max(a, n, &lo, &hi);
        printf("%d %d\n", lo, hi);
    }
    return 0;
}
