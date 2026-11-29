#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long m = n + 1;
    while (1) {
        int isPrime = 1;
        for (long long d = 2; d * d <= m; d++) {
            if (m % d == 0) {
                isPrime = 0;
                break;
            }
        }
        if (isPrime) {
            break;
        }
        m++;
    }
    printf("%lld\n", m);
    return 0;
}
