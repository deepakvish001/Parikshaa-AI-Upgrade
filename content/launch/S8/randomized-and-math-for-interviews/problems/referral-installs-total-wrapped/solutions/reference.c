#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return (a + a*r + ... + a*r^(n-1)) % m. */
long long counter_shows(long long a, long long r, long long n, long long m) {
    long long total = 0, power = 1 % m;
    for (int at = 62; at >= 0; at--) {
        if ((n >> at) == 0) continue;
        total = total * (1 + power) % m;
        power = power * power % m;
        if ((n >> at) & 1) {
            total = (total * r + 1) % m;
            power = power * r % m;
        }
    }
    return a % m * total % m;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long a, r, n, m;
        if (scanf("%lld %lld %lld %lld", &a, &r, &n, &m) != 4) return 0;
        printf("%lld\n", counter_shows(a, r, n, m));
    }
    return 0;
}
