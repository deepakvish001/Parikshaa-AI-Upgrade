#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)(n + 1));   /* t[0..n-1] */
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    long long count = 0;
    /* TODO: count the sets of 3 different questions whose total time is less than x */
    printf("%lld\n", count);
    free(t);
    return 0;
}
