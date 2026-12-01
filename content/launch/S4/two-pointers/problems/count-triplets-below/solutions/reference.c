#include <stdio.h>
#include <stdlib.h>

static int cmp(const void *a, const void *b) {
    long long x = *(const long long *)a, y = *(const long long *)b;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    long long x;
    if (scanf("%d %lld", &n, &x) != 2) return 0;
    long long *t = malloc(sizeof(long long) * (size_t)(n + 1));
    for (int i = 0; i < n; i++) scanf("%lld", &t[i]);
    qsort(t, (size_t)n, sizeof(long long), cmp);   /* the times, smallest first */
    long long count = 0;                            /* up to about 10^10 */
    for (int i = 0; i + 2 < n; i++) {
        long long need = x - t[i];
        int l = i + 1, r = n - 1;
        while (l < r) {
            if (t[l] + t[r] < need) {
                count += r - l;
                l++;
            } else {
                r--;
            }
        }
    }
    printf("%lld\n", count);
    free(t);
    return 0;
}
