#include <stdio.h>

static int a[50000];

/* Swap the first and the last box. temp keeps a copy of box 0 so it is not lost. */
void swap_ends(int *a, int n) {
    int temp = a[0];
    a[0] = a[n - 1];
    a[n - 1] = temp;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    swap_ends(a, n);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", a[i]);
    }
    putchar('\n');
    return 0;
}
