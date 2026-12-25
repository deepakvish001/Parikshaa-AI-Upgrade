#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* w holds the n weights in line order, k is the most trips allowed. */
long long min_cart_limit(const long long* w, int n, int k) {
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) high += w[i];
    while (low < high) {
        long long mid = (low + high) / 2;
        int trips = 1;
        long long total = 0, top = 0;
        for (int i = 0; i < n; i++) {
            total += w[i];
            if (w[i] > top) top = w[i];
            if (total - top > mid) {
                trips++;
                total = top = w[i];
            }
        }
        if (trips <= k) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* w = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", min_cart_limit(w, n, k));
    free(w);
    return 0;
}
