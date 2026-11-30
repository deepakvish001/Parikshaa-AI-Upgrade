#include <stdio.h>

static int a[100000];
static long long r[100000];

/* r[i] = a[0] + ... + a[i]. Keep one running total (long long: it can pass 2^31 - 1). */
void running_totals(const int *a, int n, long long *r) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
        r[i] = total;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    running_totals(a, n, r);
    for (int i = 0; i < n; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", r[i]);
    }
    putchar('\n');
    return 0;
}
