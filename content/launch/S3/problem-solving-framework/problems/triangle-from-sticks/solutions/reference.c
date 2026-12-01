#include <stdio.h>
#include <stdlib.h>

/* Sort, then walk down from the longest rod and test 3 neighbours at a time.
   x + y reaches 4*10^9, so the lengths are long long. */
static int cmp(const void *p, const void *q) {
    long long a = *(const long long *)p, b = *(const long long *)q;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &a[i]) != 1) return 0;
    qsort(a, n, sizeof(long long), cmp);
    for (int i = n - 1; i >= 2; i--) {
        if (a[i - 2] + a[i - 1] > a[i]) {
            printf("YES\n%lld %lld %lld\n", a[i - 2], a[i - 1], a[i]);
            free(a);
            return 0;
        }
    }
    printf("NO\n");
    free(a);
    return 0;
}
