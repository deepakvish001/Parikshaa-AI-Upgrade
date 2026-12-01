#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* Phase 1: send every label v in 1..n to its home index v - 1 by swaps. */
    for (int i = 0; i < n; i++) {
        while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] != a[i]) {
            int v = a[i];
            int j = v - 1;   /* compute the target index first */
            a[i] = a[j];
            a[j] = v;
        }
    }
    /* Phase 2: the first index whose label is not its home number gives the answer. */
    int ans = n + 1;
    for (int i = 0; i < n; i++) {
        if (a[i] != i + 1) {
            ans = i + 1;
            break;
        }
    }
    printf("%d\n", ans);
    free(a);
    return 0;
}
