#include <stdio.h>

static long long a[5000];

/* Return a[i] + a[i + 1] + ... + a[n - 1], using recursion (no loop).
   Base case: i == n, nothing is left. Recursive case: a[i] + sum_from(a, n, i + 1). */
long long sum_from(const long long *a, int n, int i) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    printf("%lld\n", sum_from(a, n, 0));
    return 0;
}
