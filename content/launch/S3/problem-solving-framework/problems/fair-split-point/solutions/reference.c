#include <stdio.h>
#include <stdlib.h>

/* Prefix sums in long long: the gap of split k is |2 * pre - total|. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *a = malloc(sizeof(long long) * n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (scanf("%lld", &a[i]) != 1) return 0;
        total += a[i];
    }
    long long best = -1, pre = 0;
    int best_k = 0;
    for (int k = 1; k < n; k++) {
        pre += a[k - 1];
        long long diff = llabs(2 * pre - total);
        if (best < 0 || diff < best) {
            best = diff;
            best_k = k;
        }
    }
    printf("%lld %d\n", best, best_k);
    free(a);
    return 0;
}
