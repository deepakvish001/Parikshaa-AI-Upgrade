#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long smallest_heaviest(const long long* a, int n, int k) {
    long long sum = 0, biggest = 0;
    for (int i = 0; i < n; i++) {
        sum += a[i];
        if (a[i] > biggest) biggest = a[i];
    }
    long long low = 0, high = sum - biggest;
    while (low < high) {
        long long mid = (low + high) / 2;
        long long total = 0, top = 0;
        int batches = 1;
        for (int i = 0; i < n; i++) {
            total += a[i];
            if (a[i] > top) top = a[i];
            if (total - top > mid) {
                batches++;
                total = top = a[i];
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
