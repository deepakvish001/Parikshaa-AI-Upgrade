#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long mark_total(long long n, long long m) {
    const long long mod = 1000000007LL;
    long long total = 0;
    for (long long d = m; d <= n;) {
        long long q = n / d;
        long long last = n / q;
        long long a = d + last, b = last - d + 1;
        if (a % 2 == 0) a /= 2; else b /= 2;
        long long block = (a % mod) * (b % mod) % mod;
        total = (total + block * (q % mod)) % mod;
        d = last + 1;
    }
    return total;
}

int main(void) {
    long long n, m;
    if (scanf("%lld %lld", &n, &m) != 2) return 0;
    printf("%lld\n", mark_total(n, m));
    return 0;
}
