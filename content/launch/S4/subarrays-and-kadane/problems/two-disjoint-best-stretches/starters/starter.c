#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* a[0..n-1] */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long ans = 0;   /* TODO: the largest total of 2 blocks of days that do not share a day */
    printf("%lld\n", ans);
    free(a);
    return 0;
}
