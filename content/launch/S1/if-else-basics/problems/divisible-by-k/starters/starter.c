#include <stdio.h>

int main(void) {
    long long a, k;
    if (scanf("%lld %lld", &a, &k) != 2) return 0;   /* the grams of sugar and the size of one packet are already read (long long: a can be 10^18) */

    /* yahan likho: if k divides a exactly (nothing left over), print YES, else print NO */

    return 0;
}
