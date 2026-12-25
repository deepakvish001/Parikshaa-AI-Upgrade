#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    int a = *(const int*)x, b = *(const int*)y;
    return (a > b) - (a < b);
}
/* a[i] is the value of bill i. Return the total number of carries over all pairs. */
long long bell_rings(int n, const int* a) {
    static int low[60000];
    long long total = 0;
    int largest = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > largest) largest = a[i];
    for (int k = 1; (largest >> (k - 1)) > 0; k++) {
        int limit = 1 << k;
        for (int i = 0; i < n; i++) low[i] = a[i] & (limit - 1);
        qsort(low, n, sizeof(int), by_value);
        int left = 0, right = n - 1;
        long long pairs = 0;
        while (left < right) {
            if (low[left] >= limit - low[right]) {
                pairs += right - left;
                right--;
            } else {
                left++;
            }
        }
        total += pairs;
    }
    return total;
}

int main(void) {
    static int a[60000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", bell_rings(n, a));
    return 0;
}
