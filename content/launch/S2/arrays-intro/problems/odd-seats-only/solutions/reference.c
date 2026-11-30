#include <stdio.h>

static int a[100000], res[50000];

/* Seats 1, 3, 5, ... are boxes 0, 2, 4, ...: copy them into res and return how many there are. */
int odd_seats(const int *a, int n, int *res) {
    int j = 0;
    for (int i = 0; i < n; i += 2) {
        res[j] = a[i];
        j++;
    }
    return j;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int m = odd_seats(a, n, res);
    for (int i = 0; i < m; i++) {
        if (i > 0) putchar(' ');
        printf("%d", res[i]);
    }
    putchar('\n');
    return 0;
}
