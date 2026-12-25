#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long up_to(long long n) {
    long long total = 0;
    long long power = 2;
    for (int level = 1; power / 2 < n; level++) {
        long long first = power / 2 + 1;
        long long last = power < n ? power : n;
        long long count = last - first + 1;
        long long x = first + last, y = count;
        if (x % 2 == 0) x /= 2;
        else y /= 2;
        long long series = (x % MOD) * (y % MOD) % MOD;
        long long block = ((level + 1) * series - (power % MOD) * (count % MOD) % MOD + MOD * (level + 1)) % MOD;
        total = (total + block) % MOD;
        power *= 2;
    }
    return total;
}

/* Return (E(l) + ... + E(r)) modulo 1000000007. */
long long total_minutes(long long l, long long r) {
    return (up_to(r) - up_to(l - 1) + MOD) % MOD;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long l, r;
        if (scanf("%lld %lld", &l, &r) != 2) break;
        printf("%lld\n", total_minutes(l, r));
    }
    return 0;
}
