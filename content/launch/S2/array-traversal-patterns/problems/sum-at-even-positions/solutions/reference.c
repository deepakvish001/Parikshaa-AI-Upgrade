#include <stdio.h>

static long long a[100000];

/* Positions 2, 4, 6, ... are boxes 1, 3, 5, ...: start at box 1 and jump by 2.
   The total can reach 5 * 10^13, so it is a long long. */
long long sum_at_even_positions(const long long *a, int n) {
    long long total = 0;
    for (int i = 1; i < n; i += 2) {
        total += a[i];
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", sum_at_even_positions(a, n));
    return 0;
}
