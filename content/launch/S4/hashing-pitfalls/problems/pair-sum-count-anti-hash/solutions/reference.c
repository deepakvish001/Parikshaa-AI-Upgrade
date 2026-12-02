#include <stdio.h>
#include <stdlib.h>

/* C has no hash map: sort, then walk 2 pointers from both ends, counting runs of equal codes. */
static int cmp_ll(const void *p, const void *q) {
    long long x = *(const long long *)p, y = *(const long long *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    qsort(a, (size_t)n, sizeof(long long), cmp_ll);
    long long ans = 0;
    int i = 0, j = n - 1;
    while (i < j) {
        long long s = a[i] + a[j];
        if (s < k) {
            i++;
        } else if (s > k) {
            j--;
        } else if (a[i] == a[j]) {
            /* every card from i to j has code k / 2: any 2 of them pair */
            long long m = j - i + 1;
            ans += m * (m - 1) / 2;
            break;
        } else {
            long long ci = 1, cj = 1;
            while (i + ci < j && a[i + ci] == a[i]) ci++;
            while (j - cj > i && a[j - cj] == a[j]) cj++;
            ans += ci * cj;
            i += (int)ci;
            j -= (int)cj;
        }
    }
    printf("%lld\n", ans);
    free(a);
    return 0;
}
