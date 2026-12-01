#include <stdio.h>
#include <stdbool.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    bool isPrime = true;
    if (n == 1) {
        isPrime = false;
    }
    for (long long d = 2; d * d <= n; d++) {
        if (n % d == 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        printf("PRIME\n");
    } else {
        printf("NOT PRIME\n");
    }
    return 0;
}
