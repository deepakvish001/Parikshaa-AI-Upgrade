#include <stdio.h>

static long long a[50000];

/* a points to the caller's boxes, so a[i] = ... changes the caller's prices. */
void double_all(long long *a, int n) {
    for (int i = 0; i < n; i++) {
        a[i] = a[i] * 2;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    double_all(a, n);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", a[i]);
    }
    putchar('\n');
    return 0;
}
