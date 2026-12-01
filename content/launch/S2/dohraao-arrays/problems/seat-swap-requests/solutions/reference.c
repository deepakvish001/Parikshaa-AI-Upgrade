#include <stdio.h>

static int a[50000];

/* Seats are numbered from 1 in the story; boxes are numbered from 0. */
void swap_seats(int *a, int i, int j) {
    int x = i - 1;
    int y = j - 1;
    int tmp = a[x];
    a[x] = a[y];
    a[y] = tmp;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int k = 0; k < n; k++) scanf("%d", &a[k]);
    for (int r = 0; r < q; r++) {
        int i, j;
        scanf("%d %d", &i, &j);
        swap_seats(a, i, j);
    }
    for (int k = 0; k < n; k++) {
        if (k > 0) putchar(' ');
        printf("%d", a[k]);
    }
    putchar('\n');
    return 0;
}
