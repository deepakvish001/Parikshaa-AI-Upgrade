#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long whole_root(long long v) {
    long long r = (long long)sqrtl((long double)v);
    while (r * r > v) r--;
    while ((r + 1) * (r + 1) <= v) r++;
    return r;
}

long long floor_side(long long n, long long k) {
    int top = 0;
    for (long long v = whole_root(n); v > 0; v /= 10) top += 9;
    for (int s = top; s >= 1; s--) {
        long long rest = n - k * s;
        long long x = rest > 0 ? whole_root(rest) : 0;
        if (x > 0 && x * x == rest) {
            int digits = 0;
            for (long long v = x; v > 0; v /= 10) digits += v % 10;
            if (digits == s) return x;
        }
    }
    return -1;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        if (scanf("%lld %lld", &n, &k) != 2) return 0;
        printf("%lld\n", floor_side(n, k));
    }
    return 0;
}
