#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* Pass i (0-based) puts the lightest jar of places i .. n - 1 at place i. n - 1 passes in all. */
    for (int i = 0; i < n - 1; i++) {
        int m = i;
        for (int j = i + 1; j < n; j++)
            if (a[j] < a[m]) m = j; /* strictly lighter: on a tie the leftmost stays chosen */
        int t = a[i];
        a[i] = a[m];
        a[m] = t;
        for (int k = 0; k < n; k++) printf(k > 0 ? " %d" : "%d", a[k]);
        printf("\n");
    }
    free(a);
    return 0;
}
