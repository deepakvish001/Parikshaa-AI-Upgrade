#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    long long t;
    if (scanf("%d %d %lld", &n, &k, &t) != 3) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)(n + 1));   /* a[1..n] */
    for (int i = 1; i <= n; i++) scanf("%lld", &a[i]);
    /* TODO: find the smallest j that has an i with j - i <= k and |a[i] - a[j]| <= t,
       and for it the largest such i. Print "i j", or -1 if there is none. */
    printf("0 0\n");
    free(a);
    return 0;
}
