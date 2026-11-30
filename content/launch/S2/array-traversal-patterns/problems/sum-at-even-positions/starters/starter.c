#include <stdio.h>

static long long a[100000];

/* Return the sum of the values at positions 2, 4, 6, ... (counting the first value as position 1).
   Think about how big the sum can get. */
long long sum_at_even_positions(const long long *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", sum_at_even_positions(a, n));
    return 0;
}
