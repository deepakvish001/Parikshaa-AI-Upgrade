#include <stdio.h>

static long long a[5000];

/* Total of a[i], a[i + 1], ..., a[n - 1]. */
long long sum_from(const long long *a, int n, int i) {
    /* Base case: i == n means nothing is left, and an empty part adds 0. */
    if (i == n) return 0;
    /* Leap of faith: sum_from(a, n, i + 1) is the total of a[i + 1 ..]. Add a[i] to it. */
    long long rest = sum_from(a, n, i + 1);
    return a[i] + rest;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    printf("%lld\n", sum_from(a, n, 0));
    return 0;
}
