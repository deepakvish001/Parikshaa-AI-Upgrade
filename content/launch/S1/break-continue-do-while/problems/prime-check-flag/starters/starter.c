#include <stdio.h>
#include <stdbool.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the locker code is already read */

    /* yahan likho: set a flag isPrime = true (but 1 is not prime); try d = 2, 3, 4, ... while d * d <= n; at the first d that divides n, set the flag to false and break; after the loop print PRIME or NOT PRIME */

    return 0;
}
