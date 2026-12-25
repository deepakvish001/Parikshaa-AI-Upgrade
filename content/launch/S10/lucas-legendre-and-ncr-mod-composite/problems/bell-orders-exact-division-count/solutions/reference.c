#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long upto(long long n, long long p) {
    long long total = 0;
    for (long long q = p; q <= n; q *= p) {
        long long full = n / q, rest = n % q;
        total += q * (full * (full - 1) / 2) + full * (rest + 1);
    }
    return total;
}

long long split_count(long long a, long long b, long long p) {
    return upto(b, p) - upto(a - 1, p);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, p;
        if (scanf("%lld %lld %lld", &a, &b, &p) != 3) return 0;
        printf("%lld\n", split_count(a, b, p));
    }
    return 0;
}
