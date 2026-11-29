#include <stdio.h>

int main(void) {
    const long long MOD = 1000000007LL;
    long long a;
    int b;
    if (scanf("%lld %d", &a, &b) != 2) return 0;   /* friends per person and number of rounds, already read */

    /* yahan likho: with a for loop of b rounds, multiply a long long result by a and take % MOD every round; print a^b mod 1000000007 with %lld (0^0 is 1) */

    return 0;
}
