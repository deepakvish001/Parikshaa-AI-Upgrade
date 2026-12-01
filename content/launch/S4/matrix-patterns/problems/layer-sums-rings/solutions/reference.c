#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    /* One flat array: cell (i, j) is a[i * m + j], 0-based. */
    long long *a = malloc(sizeof(long long) * (size_t)n * m);
    for (long t = 0; t < (long)n * m; t++) scanf("%lld", &a[t]);
    int top = 0, bottom = n - 1, left = 0, right = m - 1;
    while (top <= bottom && left <= right) {
        long long s = 0; /* up to about 2.4 * 10^12 */
        for (int j = left; j <= right; j++) s += a[(long)top * m + j];
        for (int i = top + 1; i <= bottom; i++) s += a[(long)i * m + right];
        if (top < bottom)
            for (int j = right - 1; j >= left; j--) s += a[(long)bottom * m + j];
        if (left < right)
            for (int i = bottom - 1; i > top; i--) s += a[(long)i * m + left];
        printf("%lld\n", s);
        top++, bottom--, left++, right--;
    }
    free(a);
    return 0;
}
