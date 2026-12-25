#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long fewest_nights(int n, int k, const int* a) {
    long long total = 0, low = a[0], high = a[0];
    for (int i = 0; i < n; i++) {
        total += a[i];
        if (a[i] < low) low = a[i];
        if (a[i] > high) high = a[i];
    }
    if (low == high) return 0;
    if (n == k) return -1;
    long long need = total - k * low;
    long long start = (need + n - k - 1) / (n - k);
    if (start < high) start = high;
    for (long long target = start; target < start + k; target++) {
        long long rest = n * target - total;
        if (rest % k == 0) return rest / k;
    }
    return -1;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", fewest_nights(n, k, a));
    free(a);
    return 0;
}
