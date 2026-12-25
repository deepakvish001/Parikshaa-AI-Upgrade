#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int safe_orders(int cap, int s, int a, int b) {
    const long long mod = 1000000007;
    if (s + a - b < 0 || s + a - b > cap) return 0;
    int n = a + b;
    long long* fact = (long long*)malloc((n + 1) * sizeof(long long));
    long long* inverse = (long long*)malloc((n + 1) * sizeof(long long));
    fact[0] = 1;
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % mod;
    long long base = fact[n], power = mod - 2, result = 1;
    while (power > 0) {
        if (power & 1) result = result * base % mod;
        base = base * base % mod;
        power >>= 1;
    }
    inverse[n] = result;
    for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % mod;
    int period = cap + 2;
    long long total = 0;
    for (int x = a % period; x <= n; x += period)
        total = (total + fact[n] * inverse[x] % mod * inverse[n - x]) % mod;
    int first = ((b - s - 1) % period + period) % period;
    for (int x = first; x <= n; x += period)
        total = (total + mod - fact[n] * inverse[x] % mod * inverse[n - x] % mod) % mod;
    free(fact);
    free(inverse);
    return (int)total;
}

int main(void) {
    int cap, s, a, b;
    if (scanf("%d %d %d %d", &cap, &s, &a, &b) != 4) return 0;
    printf("%d\n", safe_orders(cap, s, a, b));
    return 0;
}
