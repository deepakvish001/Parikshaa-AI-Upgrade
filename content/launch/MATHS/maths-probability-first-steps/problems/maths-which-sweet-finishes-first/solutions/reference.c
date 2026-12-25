#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define M 998244353LL

long long inverse(long long b) {
    long long r = 1, e = M - 2;
    while (e > 0) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}
/* Writes the three chances (kaju, barfi, peda), modulo M, into out. */
void first_to_finish(long long a, long long b, long long c, long long* out) {
    long long s = inverse(a + b + c);
    long long ab = inverse(a + b);
    long long ac = inverse(a + c);
    long long bc = inverse(b + c);
    out[0] = b * c % M * s % M * (ab + ac) % M;
    out[1] = a * c % M * s % M * (ab + bc) % M;
    out[2] = a * b % M * s % M * (ac + bc) % M;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b, c, out[3];
        if (scanf("%lld %lld %lld", &a, &b, &c) != 3) return 0;
        first_to_finish(a, b, c, out);
        printf("%lld %lld %lld\n", out[0], out[1], out[2]);
    }
    return 0;
}
