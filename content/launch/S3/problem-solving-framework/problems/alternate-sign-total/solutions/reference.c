#include <stdio.h>

/* Every pair of moves (1 - 2, 3 - 4, ...) adds -1. n is up to 10^18: long long. */
long long position(long long n) {
    if (n % 2 == 0) return -(n / 2);
    return (n + 1) / 2;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long n;
        if (scanf("%lld", &n) != 1) return 0;
        printf("%lld\n", position(n));
    }
    return 0;
}
