#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long total = 0;
    while (n > 0) {
        long long d = n % 10;
        if (d % 2 == 0) {
            total += d;
        }
        n /= 10;
    }
    printf("%lld\n", total);
    return 0;
}
