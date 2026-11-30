#include <stdio.h>

static int a[50000];

/* Return how many days have a value at or above the average of all days.
   Tip: the total can pass 2^31 - 1, so keep it in long long, and avoid decimals:
   a[i] >= total / n is the same as a[i] * n >= total. */
int count_at_or_above(const int *a, int n) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", count_at_or_above(a, n));
    return 0;
}
