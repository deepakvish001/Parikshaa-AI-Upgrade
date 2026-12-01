#include <math.h>
#include <stdio.h>

/* The exact integer cube root of y: round cbrt, then correct with integer checks. */
static long long icbrt(long long y) {
    long long b = llround(cbrt((double)y));
    while (b > 0 && b * b * b > y) b--;
    while ((b + 1) * (b + 1) * (b + 1) <= y) b++;
    return b;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long x;
        if (scanf("%lld", &x) != 1) break;
        int count = 0;
        for (long long a = 1; 2 * a * a * a <= x; a++) {
            long long rest = x - a * a * a;
            long long b = icbrt(rest);
            if (b * b * b == rest) count++;
        }
        printf("%d\n", count);
    }
    return 0;
}
