#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int primes_of(long long x, long long* p_out, int* k_out) {
    int count_found = 0;
    for (long long p = 2; p * p <= x; p += p == 2 ? 1 : 2) {
        int k = 0;
        while (x % p == 0) {
            x /= p;
            k++;
        }
        if (k) {
            p_out[count_found] = p;
            k_out[count_found++] = k;
        }
    }
    if (x > 1) {
        p_out[count_found] = x;
        k_out[count_found++] = 1;
    }
    return count_found;
}

static long long times_mod(long long x, long long y, long long m) {
    return ((x * (y >> 20) % m << 20) + x * (y & 0xFFFFF)) % m;
}

static long long power_mod(long long base, long long e, long long m) {
    long long result = 1 % m;
    base %= m;
    for (; e > 0; e >>= 1) {
        if (e & 1) result = times_mod(result, base, m);
        base = times_mod(base, base, m);
    }
    return result;
}

static long long common_factor(long long x, long long y) {
    while (y) {
        long long r = x % y;
        x = y;
        y = r;
    }
    return x;
}
/* Return the number of lamps over D evenings modulo 1000000007. */
long long lucky_total(long long n, long long a, long long D) {
    long long mod = 1000000007;
    long long primes[64], small[64];
    int powers[64], unused[64];
    static long long order_of[20000], phi_of[20000];
    int size = 1;
    order_of[0] = 1;
    phi_of[0] = 1;
    int found = primes_of(n, primes, powers);
    for (int i = 0; i < found; i++) {
        long long p = primes[i], order = p - 1;
        int inner = primes_of(p - 1, small, unused);
        for (int t = 0; t < inner; t++)
            while (order % small[t] == 0 && power_mod(a, order / small[t], p) == 1) order /= small[t];
        long long block = 1;
        int base = size;
        for (int j = 0; j < powers[i]; j++) {
            block *= p;
            while (power_mod(a, order, block) != 1 % block) order *= p;
            long long phi = block - block / p;
            for (int t = 0; t < base; t++) {
                order_of[size] = order_of[t] / common_factor(order_of[t], order) * order;
                phi_of[size++] = phi_of[t] * phi;
            }
        }
    }
    long long total = 0;
    for (int t = 0; t < size; t++) total = (total + (phi_of[t] % mod) * ((D / order_of[t]) % mod)) % mod;
    return total;
}

int main(void) {
    long long n, a, D;
    if (scanf("%lld %lld %lld", &n, &a, &D) != 3) return 0;
    printf("%lld\n", lucky_total(n, a, D));
    return 0;
}
