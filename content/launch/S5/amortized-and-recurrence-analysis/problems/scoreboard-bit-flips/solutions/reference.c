#include <stdio.h>

/* Bulb i (worth 2^i) flips once every 2^i steps, so counting from 0 to n it flips n / 2^i times. */
long long flips_from_zero(long long n) {
    long long total = 0;
    long long step = 1;
    while (step <= n) {
        total += n / step;
        step *= 2;
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        printf("%lld\n", flips_from_zero(b) - flips_from_zero(a));
    }
    return 0;
}
