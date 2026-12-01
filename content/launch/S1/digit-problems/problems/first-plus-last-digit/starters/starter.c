#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the ticket number is already read (64-bit: it can be 10^18) */

    /* yahan likho: take the last digit with n % 10; then divide n by 10 while it still has 2 or more digits, so the first digit is left; print first + last */

    return 0;
}
