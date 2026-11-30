#include <stdio.h>

static int a[100000], res[50000];

/* Copy the roll numbers at seats 1, 3, 5, ... (seat 1 is box 0) into res,
   and return how many you copied. */
int odd_seats(const int *a, int n, int *res) {
    /* TODO: your code here */
    return (n + 1) / 2;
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
