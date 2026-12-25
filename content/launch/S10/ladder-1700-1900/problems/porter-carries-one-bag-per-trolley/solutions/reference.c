#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long smallest_limit(int n, int m, const int* w) {
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) high += w[i];
    while (low < high) {
        long long mid = (low + high) / 2, total = 0, top = 0;
        int used = 1;
        for (int i = 0; i < n; i++) {
            total += w[i];
            if (w[i] > top) top = w[i];
            if (total - top > mid) {
                used++;
                total = top = w[i];
            }
        }
        if (used <= m) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &w[i]);
    printf("%lld\n", smallest_limit(n, m, w));
    return 0;
}
