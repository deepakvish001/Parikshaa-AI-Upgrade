#include <stdio.h>

int main(void) {
    long long n;
    if (scanf("%lld", &n) != 1) return 0;   /* the ticket number is already read (64-bit: it can be 10^18) */

    /* yahan likho: keep a copy of n, build the reverse of n with a while loop (64-bit), and print YES if the reverse equals the copy, else NO */

    return 0;
}
