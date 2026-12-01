#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the parcel number is already read (64-bit: it can be 10^18) */

    /* yahan likho: build the reverse of n as a number with a while loop (rev = rev * 10 + n % 10); keep rev 64-bit too; print it */

    return 0;
}
