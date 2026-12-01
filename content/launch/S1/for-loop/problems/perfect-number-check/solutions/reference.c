#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    long long total = 0;
    for (long long i = 1; i * i <= n; i++) {
        if (n % i == 0) {
            total += i;
            if (i != n / i) {
                total += n / i;
            }
        }
    }
    total -= n;
    printf("%s\n", total == n ? "PERFECT" : "NOT PERFECT");
    return 0;
}
