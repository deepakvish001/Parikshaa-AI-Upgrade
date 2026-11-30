#include <stdio.h>

static long long a[100000];

/* Return the sum of all the numbers in a. Think about how big the sum can get. */
long long total_sales(const long long *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", total_sales(a, n));
    return 0;
}
