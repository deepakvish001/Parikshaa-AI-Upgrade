#include <stdio.h>

static long long a[100000];

/* Return the sum of the two biggest values of a, taken from two different boxes. */
long long top_two_sum(const long long *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", top_two_sum(a, n));
    return 0;
}
