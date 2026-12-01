#include <stdio.h>

static int a[3000];

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int p = 1; p <= k; p++) {
        /* After p - 1 passes the last p - 1 places are final, so this pass stops at n - p. */
        int swapped = 0;
        for (int j = 0; j + 1 <= n - p; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break; /* sorted: the remaining passes would change nothing */
    }
    for (int i = 0; i < n; i++) printf("%d%c", a[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
