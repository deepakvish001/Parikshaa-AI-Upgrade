#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the change in balance is already read (64-bit: it can be up to 10^18) */

    /* yahan likho: if n > 0 print POSITIVE, else if n < 0 print NEGATIVE, else print ZERO */

    return 0;
}
