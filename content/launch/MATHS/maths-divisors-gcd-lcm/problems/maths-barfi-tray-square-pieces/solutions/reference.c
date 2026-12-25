#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of squares and writes the side of the last one. */
long long cut_tray(long long a, long long b, long long* side) {
    long long total = 0;
    while (b != 0) {
        total += a / b;
        long long rest = a % b;
        a = b;
        b = rest;
    }
    *side = a;
    return total;
}

int main(void) {
    long long a, b, side;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    long long total = cut_tray(a, b, &side);
    printf("%lld %lld\n", total, side);
    return 0;
}
