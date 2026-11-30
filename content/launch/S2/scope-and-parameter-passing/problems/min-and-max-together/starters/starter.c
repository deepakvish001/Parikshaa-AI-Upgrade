#include <stdio.h>

static int a[50000];

/* Write the smallest number of a into *lo and the biggest into *hi. */
void min_max(const int *a, int n, int *lo, int *hi) {
    /* TODO: your code here */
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
