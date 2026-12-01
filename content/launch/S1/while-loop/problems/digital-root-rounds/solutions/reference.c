#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;
    int rounds = 0;
    while (n >= 10) {                    /* outer loop: one round per digit sum */
        long long s = 0;
        while (n > 0) {                  /* inner loop: add up the digits of n */
            s = s + n % 10;
            n = n / 10;
        }
        n = s;
        rounds++;
    }
    printf("%d %lld\n", rounds, n);
    return 0;
}
