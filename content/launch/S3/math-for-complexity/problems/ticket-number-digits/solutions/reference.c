#include <stdio.h>

/* n is up to 10^18, so it needs long long. Pure integer work: no log10, no doubles. */
int digit_count(long long n) {
    int digits = 0;
    while (n > 0) {
        n = n / 10;
        digits++;
    }
    return digits;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long n;
        scanf("%lld", &n);
        printf("%d\n", digit_count(n));
    }
    return 0;
}
