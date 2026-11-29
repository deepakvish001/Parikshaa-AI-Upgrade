#include <stdio.h>

static long long a[100000];

/* Return the value of a closest to t. On a tie, return the smaller value.
   Think about how big the gap between a value and t can get. */
long long nearest_to_target(const long long *a, int n, long long t) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    long long t;
    if (scanf("%d %lld", &n, &t) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", nearest_to_target(a, n, t));
    return 0;
}
