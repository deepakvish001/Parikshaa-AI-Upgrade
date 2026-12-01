#include <stdio.h>

static int a[50000];

/* Box i pairs with box n - 1 - i. There are n / 2 pairs; if n is odd, box n / 2 is left alone. */
void print_pairs(const int *a, int n) {
    int m = n / 2;
    for (int i = 0; i < m; i++) {
        int j = n - 1 - i;
        printf("%d %d\n", a[i], a[j]);
    }
    if (n % 2 == 1) {
        printf("%d\n", a[m]);
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    print_pairs(a, n);
    return 0;
}
