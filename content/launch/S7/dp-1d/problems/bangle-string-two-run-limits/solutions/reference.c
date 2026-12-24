#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_sets(int n, int a, int b) {
    long long mod = 1000000007LL;
    long long* red_sum = (long long*)calloc(n + 2, sizeof(long long));
    long long* green_sum = (long long*)calloc(n + 2, sizeof(long long));
    red_sum[1] = green_sum[1] = 1;
    long long red = 1, green = 1;
    for (int i = 1; i <= n; i++) {
        red = (green_sum[i] - green_sum[i - a > 0 ? i - a : 0] + mod) % mod;
        green = (red_sum[i] - red_sum[i - b > 0 ? i - b : 0] + mod) % mod;
        red_sum[i + 1] = (red_sum[i] + red) % mod;
        green_sum[i + 1] = (green_sum[i] + green) % mod;
    }
    free(red_sum);
    free(green_sum);
    return (red + green) % mod;
}

int main(void) {
    int n, a, b;
    if (scanf("%d %d %d", &n, &a, &b) != 3) return 0;
    printf("%lld\n", count_sets(n, a, b));
    return 0;
}
