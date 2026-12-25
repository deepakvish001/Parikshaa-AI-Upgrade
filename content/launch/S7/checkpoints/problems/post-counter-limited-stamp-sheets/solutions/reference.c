#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_postage(int s, int n, const int* value, const int* stock) {
    const long long mod = 1000000007;
    static long long ways[10005], run[10005];
    ways[0] = 1;
    for (int i = 0; i < n; i++) {
        long long v = value[i], width = (stock[i] + 1LL) * v;
        for (int total = 0; total <= s; total++) {
            run[total] = ways[total];
            if (total >= v) run[total] = (run[total] + run[total - v]) % mod;
        }
        for (int total = s; total >= 0; total--) {
            long long out = total >= width ? run[total - width] : 0;
            ways[total] = (run[total] - out + mod) % mod;
        }
        ways[0] = 1;
    }
    return ways[s];
}

int main(void) {
    int n, s, value[100], stock[100];
    if (scanf("%d %d", &n, &s) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &value[i], &stock[i]);
    printf("%lld\n", count_postage(s, n, value, stock));
    return 0;
}
