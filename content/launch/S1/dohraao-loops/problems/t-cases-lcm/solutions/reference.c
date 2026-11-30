#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int tc = 1; tc <= t; tc++) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        long long x = a, y = b;
        while (y != 0) {
            long long r = x % y;
            x = y;
            y = r;
        }
        long long g = x;
        printf("%lld\n", a / g * b);
    }
    return 0;
}
