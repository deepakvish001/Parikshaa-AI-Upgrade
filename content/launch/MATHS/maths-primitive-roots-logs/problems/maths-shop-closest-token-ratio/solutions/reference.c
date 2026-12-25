#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes a and b, the closest allowed fraction to p/q. */
void best_pair(long long p, long long q, long long A, long long B, long long* outA, long long* outB) {
    long long a = 0, b = 1, c = 1, d = 0;
    long long low = p, high = q;
    while (1) {
        long long na = a + c, nb = b + d;
        if (na > A || nb > B) break;
        if (low == high) { *outA = na; *outB = nb; return; }
        if (low > high) {
            long long k = (low - 1) / high;
            if ((A - a) / c < k) k = (A - a) / c;
            if (d && (B - b) / d < k) k = (B - b) / d;
            a += k * c; b += k * d; low -= k * high;
        } else {
            long long k = (high - 1) / low;
            if ((B - d) / b < k) k = (B - d) / b;
            if (a && (A - c) / a < k) k = (A - c) / a;
            c += k * a; d += k * b; high -= k * low;
        }
    }
    if (a != 0 && (d == 0 || (__int128)low * d <= (__int128)high * b)) { *outA = a; *outB = b; }
    else { *outA = c; *outB = d; }
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long p, q, A, B, a, b;
        if (scanf("%lld %lld %lld %lld", &p, &q, &A, &B) != 4) return 0;
        best_pair(p, q, A, B, &a, &b);
        printf("%lld %lld\n", a, b);
    }
    return 0;
}
