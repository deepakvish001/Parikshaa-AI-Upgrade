#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Count the minutes 1..t in which exactly one bell rings. */
long long alone_minutes(long long a, long long b, long long t) {
    long long x = a, y = b;
    while (y != 0) {
        long long r = x % y;
        x = y;
        y = r;
    }
    long long common = a / x * b;
    return t / a + t / b - 2 * (t / common);
}

int main(void) {
    long long a, b, t;
    if (scanf("%lld %lld %lld", &a, &b, &t) != 3) return 0;
    printf("%lld\n", alone_minutes(a, b, t));
    return 0;
}
