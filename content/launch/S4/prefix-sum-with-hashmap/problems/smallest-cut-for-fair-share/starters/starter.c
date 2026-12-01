#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long p;
    if (scanf("%d %lld", &n, &p) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* a[0..n-1]: the earnings of days 1..n */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long ans = 0;   /* TODO: the length of the shortest stretch to give away, 0 or -1 */
    printf("%lld\n", ans);
    free(a);
    return 0;
}
