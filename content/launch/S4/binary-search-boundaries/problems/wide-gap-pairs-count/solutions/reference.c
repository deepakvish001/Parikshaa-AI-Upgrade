#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);   /* joining days, non-decreasing */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    long long cnt = 0;
    for (int i = 0; i < n; i++) {
        long long need = a[i] + d;
        /* j = the first index after i with a[j] >= need (first true; n when there is none) */
        int lo = i + 1, hi = n - 1, j = n;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= need) { j = mid; hi = mid - 1; }
            else lo = mid + 1;
        }
        cnt += n - j;
    }
    printf("%lld\n", cnt);
    free(a);
    return 0;
}
