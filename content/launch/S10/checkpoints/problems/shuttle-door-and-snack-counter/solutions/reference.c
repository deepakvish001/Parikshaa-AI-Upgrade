#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long open_before(long long x, long long b, long long v) {
    long long rest = x % b;
    return x / b * v + (rest < v ? rest : v);
}

long long lucky_minute(long long a, long long u, long long b, long long v, long long k) {
    long long g = a, r = b;
    while (r != 0) {
        long long t = g % r;
        g = r;
        r = t;
    }
    long long stays = b / g, total = 0;
    for (long long i = 0; i < stays; i++) total += open_before(i * a + u, b, v) - open_before(i * a, b, v);
    long long full = (k - 1) / total, left = (k - 1) % total;
    for (long long i = 0; i < stays; i++) {
        long long first = open_before(i * a, b, v);
        long long here = open_before(i * a + u, b, v) - first;
        if (left < here) {
            long long index = first + left;
            return full * stays * a + index / v * b + index % v;
        }
        left -= here;
    }
    return -1;
}

int main(void) {
    long long a, u, b, v, k;
    if (scanf("%lld %lld %lld %lld %lld", &a, &u, &b, &v, &k) != 5) return 0;
    printf("%lld\n", lucky_minute(a, u, b, v, k));
    return 0;
}
