#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL

static long long power_mod(long long base, long long e) {
    long long result = 1;
    base %= MOD;
    while (e > 0) {
        if (e & 1) result = result * base % MOD;
        base = base * base % MOD;
        e >>= 1;
    }
    return result;
}

static long long part(long long seats, long long kids) {
    if (kids == 0) return 1;
    return (seats + 1 - kids) * power_mod(seats + 1, kids - 1) % MOD;
}

/* Return the number of favourite lists (mod MOD) that seat everyone and leave seat x empty. */
long long count_lists(long long s, long long c, long long x) {
    long long front = x - 1, back = s - x;
    long long low = c - back > 0 ? c - back : 0;
    long long high = c < front ? c : front;
    if (low > high) return 0;
    long long* inv = (long long*)malloc((high + 2) * sizeof(long long));
    inv[0] = 0;
    inv[1] = 1;
    for (long long i = 2; i <= high; i++) inv[i] = MOD - (MOD / i) * inv[MOD % i] % MOD;
    long long ways = 1, total = 0;
    for (long long j = 0; j <= high; j++) {
        if (j) ways = ways * (c - j + 1) % MOD * inv[j] % MOD;
        if (j >= low) total = (total + ways * part(front, j) % MOD * part(back, c - j)) % MOD;
    }
    free(inv);
    return total;
}

int main(void) {
    long long s, c, x;
    if (scanf("%lld %lld %lld", &s, &c, &x) != 3) return 0;
    printf("%lld\n", count_lists(s, c, x));
    return 0;
}
