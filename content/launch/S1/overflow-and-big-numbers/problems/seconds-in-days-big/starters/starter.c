#include <stdio.h>

int main(void) {
    long long days;
    if (scanf("%lld", &days) != 1) return 0;   /* the number of days is already read (long long: the seconds can pass 2^31 - 1) */

    /* yahan likho: multiply days by 86400 (the seconds in one day), then print the result (use %lld) */

    return 0;
}
