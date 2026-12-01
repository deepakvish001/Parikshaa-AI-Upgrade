#include <stdio.h>

static int a[100000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* Desk i + 1 (index i) must end with roll i + 1, so roll r belongs at index r - 1. */
    int swaps = 0;
    int i = 0;
    while (i < n) {
        int r = a[i];
        if (r != i + 1) {
            /* Work out the target index first, then swap with a temp. */
            int j = r - 1;
            int tmp = a[i];
            a[i] = a[j];
            a[j] = tmp;
            swaps++;
        } else {
            i++;
        }
    }
    for (int k = 0; k < n; k++) printf(k ? " %d" : "%d", a[k]);
    printf("\n%d\n", swaps);
    return 0;
}
