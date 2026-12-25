#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* price[d] is the cost for a station with d cables, d = 1..n-1. Returns the sum of all bills. */
long long total_bill(int n, const long long* price) {
    const long long mod = 1000000007LL;
    long long* inv = (long long*)malloc((n + 1) * sizeof(long long));
    inv[1] = 1;
    for (int i = 2; i <= n; i++) inv[i] = (mod - mod / i) * inv[mod % i] % mod;
    long long total = 0, ways = 1, power = 1;
    for (int d = n - 1; d >= 1; d--) {
        total = (total + price[d] % mod * ways % mod * power) % mod;
        power = power * (n - 1) % mod;
        ways = ways * (d - 1) % mod * inv[n - d] % mod;
    }
    free(inv);
    return total * n % mod;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* price = (long long*)calloc(n, sizeof(long long));
    for (int d = 1; d < n; d++) scanf("%lld", &price[d]);
    printf("%lld\n", total_bill(n, price));
    free(price);
    return 0;
}
