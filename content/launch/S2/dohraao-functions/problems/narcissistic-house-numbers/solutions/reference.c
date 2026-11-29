#include <stdio.h>

/* Drop the last digit until nothing is left. Zeros inside n count as digits too. */
int count_digits(long long n) {
    int count = 0;
    while (n > 0) {
        count++;
        n /= 10;
    }
    return count;
}

/* Multiply base into result exp times. power(x, 0) = 1. */
long long power(long long base, int exp) {
    long long result = 1;
    for (int i = 0; i < exp; i++) result *= base;
    return result;
}

/* Every digit raised to the number of digits, all added up.
   The sum can pass 2^31 (999999999 gives about 3.5 * 10^9), so it is long long. */
long long digit_power_sum(long long n) {
    int k = count_digits(n);
    long long total = 0;
    while (n > 0) {
        total += power(n % 10, k);
        n /= 10;
    }
    return total;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%s\n", digit_power_sum(n) == n ? "YES" : "NO");
    }
    return 0;
}
