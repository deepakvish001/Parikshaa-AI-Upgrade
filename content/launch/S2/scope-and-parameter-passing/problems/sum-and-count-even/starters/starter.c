#include <stdio.h>

static long long a[100000];

/* Write the sum of all values into *total and the count of even values into *evens. */
void stats(const long long *a, int n, long long *total, int *evens) {
    /* TODO: your code here */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long total = 0;
    int evens = 0;
    stats(a, n, &total, &evens);
    printf("%lld %d\n", total, evens);
    return 0;
}
