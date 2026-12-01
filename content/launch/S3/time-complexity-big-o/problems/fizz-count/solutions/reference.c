#include <stdio.h>

/* Inclusion-exclusion: multiples of 3, plus multiples of 5, minus the multiples of 15 counted twice.
   n is up to 10^18, so it must be long long. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        long long n;
        if (scanf("%lld", &n) != 1) return 0;
        printf("%lld\n", n / 3 + n / 5 - n / 15);
    }
    return 0;
}
