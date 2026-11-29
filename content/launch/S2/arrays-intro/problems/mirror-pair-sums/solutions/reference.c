#include <stdio.h>

static int a[50000];
static long long r[25000];

/* Fill r with (n + 1) / 2 sums: box i plus its mirror box n - 1 - i.
   For odd n the last step reaches the middle box, whose mirror is itself. */
void mirror_pair_sums(const int *a, int n, long long *r) {
    int m = (n + 1) / 2;
    for (int i = 0; i < m; i++) {
        r[i] = (long long)a[i] + a[n - 1 - i];
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    mirror_pair_sums(a, n, r);
    int m = (n + 1) / 2;
    for (int i = 0; i < m; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", r[i]);
    }
    putchar('\n');
    return 0;
}
