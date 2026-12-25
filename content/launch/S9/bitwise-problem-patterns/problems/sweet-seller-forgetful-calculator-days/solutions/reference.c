#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the number of boxes sold on day i + 1. Return the number of trusted stretches. */
long long trusted_stretches(int n, long long k, const int* a) {
    long long total = 0, s = 0;
    int left = 0, x = 0;
    for (int right = 0; right < n; right++) {
        s += a[right];
        x ^= a[right];
        while (s - x > k) {
            s -= a[left];
            x ^= a[left];
            left++;
        }
        total += right - left + 1;
    }
    return total;
}

int main(void) {
    static int a[100000];
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", trusted_stretches(n, k, a));
    return 0;
}
