#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long smallest_heaviest(const long long* a, int n, int k) {
    long long sum = 0, biggest = 0, second = 0;
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] > biggest) {
            second = biggest;
            biggest = a[i];
        } else if (a[i] > second) second = a[i];
    }
    long long low = 0, high = sum - biggest - second;
    while (low < high) {
        long long mid = (low + high) / 2;
        long long total = 0, top = 0, next_top = 0;
        int batches = 1;
        for (int i = 0; i < n; i++) {
            total += a[i];
            if (a[i] > top) {
                next_top = top;
                top = a[i];
            } else if (a[i] > next_top) next_top = a[i];
            if (total - top - next_top > mid) {
                batches++;
                total = top = a[i];
                next_top = 0;
            }
        }
        if (batches <= k) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", smallest_heaviest(a, n, k));
    free(a);
    return 0;
}
