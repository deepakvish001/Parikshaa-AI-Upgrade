#include <stdio.h>

static int a[50000];

/* Change the caller's array a: below lo becomes lo, above hi becomes hi. */
void clamp_all(int *a, int n, int lo, int hi) {
    /* TODO: your code here */
}

int main(void) {
    int n, lo, hi;
    if (scanf("%d %d %d", &n, &lo, &hi) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    clamp_all(a, n, lo, hi);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", a[i]);
    }
    putchar('\n');
    return 0;
}
