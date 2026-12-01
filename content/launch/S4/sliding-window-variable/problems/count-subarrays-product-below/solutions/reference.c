#include <stdio.h>

static long long a[100000];

int main(void) {
    int n;
    long long K;
    if (scanf("%d %lld", &n, &K) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* The window is a[left..right]; prod is the product of its cards (1 when empty). */
    int left = 0;
    long long prod = 1;
    long long count = 0; /* up to 5 * 10^9: 64-bit */
    for (int right = 0; right < n; right++) {
        prod *= a[right];
        while (left <= right && prod >= K) { /* left <= right: with K = 1 nothing is ever small enough */
            prod /= a[left];
            left++;
        }
        count += right - left + 1;
    }
    printf("%lld\n", count);
    return 0;
}
