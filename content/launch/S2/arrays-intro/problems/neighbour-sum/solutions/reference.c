#include <stdio.h>

static int a[100000], b[100000];

/* Fill b: box i gets the left neighbour plus the right neighbour.
   A neighbour that does not exist counts as 0. */
void neighbour_sum(const int *a, int n, int *b) {
    for (int i = 0; i < n; i++) {
        int left = 0;
        if (i > 0) left = a[i - 1];
        int right = 0;
        if (i < n - 1) right = a[i + 1];
        b[i] = left + right;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    neighbour_sum(a, n, b);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", b[i]);
    }
    putchar('\n');
    return 0;
}
