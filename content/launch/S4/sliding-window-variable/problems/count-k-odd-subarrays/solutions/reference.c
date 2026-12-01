#include <stdio.h>
#include <stdlib.h>

/* Stretches with at most lim odd house numbers, counted by the delivery where they end. */
static long long at_most(const int *a, int n, int lim) {
    if (lim < 0) return 0;
    long long total = 0;
    int odd = 0, left = 0;
    for (int right = 0; right < n; right++) {
        if (a[right] % 2 != 0) odd++;   /* -3 % 2 is -1 in C, so test != 0 */
        while (odd > lim) {
            if (a[left] % 2 != 0) odd--;
            left++;
        }
        total += right - left + 1;
    }
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", at_most(a, n, k) - at_most(a, n, k - 1));
    free(a);
    return 0;
}
