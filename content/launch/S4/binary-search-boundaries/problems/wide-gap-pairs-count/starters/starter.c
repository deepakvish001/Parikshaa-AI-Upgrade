#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* joining days, non-decreasing */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long cnt = 0;
    /* TODO: count the pairs i < j with a[j] - a[i] >= d */
    printf("%lld\n", cnt);
    free(a);
    return 0;
}
