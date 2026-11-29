#include <stdio.h>

static long long a[5000];

/* Reverse a[0 .. n - 1] in place. i is the left index of the next pair, j its mirror. */
void reverse_from(long long *a, int n, int i) {
    int j = n - 1 - i;
    /* Base case: the indexes met (odd n) or crossed (even n). Nothing is left to swap. */
    if (i >= j) return;
    long long tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
    /* Leap of faith: reverse_from(a, n, i + 1) reverses the middle part. */
    reverse_from(a, n, i + 1);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 0; k < n; k++) scanf("%lld", &a[k]);
    reverse_from(a, n, 0);
    for (int k = 0; k < n; k++) printf(k ? " %lld" : "%lld", a[k]);
    printf("\n");
    return 0;
}
