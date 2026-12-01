#include <stdio.h>
#include <stdlib.h>

/* Sort, then 2 pointers; the count needs 64 bits. */
static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

static long long a[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 24 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        long long k;
        if (scanf("%d %lld", &n, &k) != 2) return 0;
        for (int i = 0; i < n; i++)
            if (scanf("%lld", &a[i]) != 1) return 0;
        qsort(a, n, sizeof(long long), cmp);
        long long count = 0;
        int l = 0, r = n - 1;
        while (l < r) {
            if (a[l] + a[r] >= k) {
                count += r - l;
                r--;
            } else {
                l++;
            }
        }
        pos += sprintf(out + pos, "%lld\n", count);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
