#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long mx = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        if (a[i] > mx) mx = a[i];
    }
    long long total = 0;
    /* bit b adds 2^b for each of the ones * zeros pairs that differ in it */
    for (int b = 0; (mx >> b) > 0; b++) {
        long long ones = 0;
        for (int i = 0; i < n; i++) ones += (a[i] >> b) & 1;
        total += ones * (n - ones) * (1LL << b);
    }
    printf("%lld\n", total);
    free(a);
    return 0;
}
