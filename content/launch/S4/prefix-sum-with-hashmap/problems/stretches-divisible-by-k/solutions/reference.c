#include <stdio.h>
#include <stdlib.h>

/* The same count without a hash map: collect the remainders of pre[0..n], sort them, and every
   group of c equal remainders gives c * (c - 1) / 2 stretches. O(n log n). */
static int cmp_ll(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *rem = malloc(sizeof(long long) * (size_t)(n + 1));
    long long pre = 0;
    rem[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        pre += x;
        rem[i] = ((pre % k) + k) % k;   /* C % can be negative: shift it into 0..k-1 */
    }
    qsort(rem, (size_t)(n + 1), sizeof(long long), cmp_ll);
    long long ans = 0;
    int i = 0;
    while (i <= n) {
        int j = i;
        while (j <= n && rem[j] == rem[i]) j++;
        long long c = j - i;
        ans += c * (c - 1) / 2;
        i = j;
    }
    printf("%lld\n", ans);
    free(rem);
    return 0;
}
