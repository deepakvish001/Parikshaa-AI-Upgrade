#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define P 998244353LL

static long long power(long long b, long long e) {
    long long r = 1;
    for (b %= P; e; e >>= 1, b = b * b % P)
        if (e & 1) r = r * b % P;
    return r;
}

/* Returns the hour of the changed reading (0 if none) and writes its true value. y[0] is hour 1. */
long long find_garbled(int d, const long long* y, long long* true_value) {
    static long long inverse[80010], choose[80010];
    int order = d + 1;
    inverse[1] = 1;
    for (int i = 2; i <= order; i++) inverse[i] = P - (P / i) * inverse[P % i] % P;
    choose[0] = 1;
    for (int t = 0; t < order; t++) choose[t + 1] = choose[t] * (order - t) % P * inverse[t + 1] % P;
    long long first = 0, second = 0;
    for (int t = 0; t <= order; t++) {
        long long c = (order - t) % 2 == 0 ? choose[t] : P - choose[t];
        first = (first + c * y[t]) % P;
        second = (second + c * y[t + 1]) % P;
    }
    *true_value = 0;
    if (first == 0 && second == 0) return 0;
    long long hour = (second * (d + 3) - first + P) % P * power((second - first + P) % P, P - 2) % P;
    long long error = second;
    if (hour <= d + 2) {
        int t = (int)hour - 1;
        long long c = (order - t) % 2 == 0 ? choose[t] : P - choose[t];
        error = first * power(c, P - 2) % P;
    }
    *true_value = (y[hour - 1] - error + P) % P;
    return hour;
}

int main(void) {
    static long long y[80010];
    int d;
    if (scanf("%d", &d) != 1) return 0;
    for (int i = 0; i < d + 3; i++) scanf("%lld", &y[i]);
    long long value;
    long long hour = find_garbled(d, y, &value);
    printf("%lld %lld\n", hour, value);
    return 0;
}
