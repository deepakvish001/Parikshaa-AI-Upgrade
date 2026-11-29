#include <stdio.h>

static int a[100000], b[100000];

/* Fill b: box i gets a[i] minus the first day's delay a[0]. */
void gap_from_first(const int *a, int n, int *b) {
    for (int i = 0; i < n; i++) {
        b[i] = a[i] - a[0];
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    gap_from_first(a, n, b);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", b[i]);
    }
    putchar('\n');
    return 0;
}
