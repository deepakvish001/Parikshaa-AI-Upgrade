#include <stdio.h>

static int a[30000];

/* i and j are box numbers (0-based). a points to the caller's boxes. */
void swap_at(int *a, int i, int j) {
    int temp = a[i];
    a[i] = a[j];
    a[j] = temp;
}

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &q);
    while (q--) {
        int i, j;
        scanf("%d %d", &i, &j);
        swap_at(a, i - 1, j - 1);
    }
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%d", a[i]);
    }
    putchar('\n');
    return 0;
}
