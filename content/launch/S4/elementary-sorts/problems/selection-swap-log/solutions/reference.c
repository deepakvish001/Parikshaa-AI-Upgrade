#include <stdio.h>

static int a[2001];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]); /* 1-based: a[1..n] */
    int swaps = 0;
    /* Pass i puts the smallest of a[i..n] at position i. */
    for (int i = 1; i < n; i++) {
        int j = i;
        for (int k = i + 1; k <= n; k++) {
            if (a[k] < a[j]) j = k; /* strictly smaller: the first minimum stays */
        }
        if (j == i) continue; /* already in place: no swap, nothing to log */
        int t = a[i];
        a[i] = a[j];
        a[j] = t;
        swaps++;
        printf("%d %d\n", i, j);
    }
    printf("%d\n", swaps);
    return 0;
}
