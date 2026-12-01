#include <stdio.h>

int main(void) {
    long long a, b, k;
    if (scanf("%lld %lld %lld", &a, &b, &k) != 3) return 0;   /* a, b and k are already read */

    /* yahan likho: run for (i = a; i < b; i += k), count the rounds and remember the last i inside the body;
       print the count and the last i, or the count 0 and NONE (careful: i + k can pass 2^31 - 1) */

    return 0;
}
