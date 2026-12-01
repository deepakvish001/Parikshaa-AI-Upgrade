#include <stdio.h>

static long long a[100000];

/* Add every day's sales. The total can reach 10^14, so it must be long long. */
long long total_sales(const long long *a, int n) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        total += a[i];
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", total_sales(a, n));
    return 0;
}
