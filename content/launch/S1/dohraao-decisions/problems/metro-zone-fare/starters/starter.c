#include <stdio.h>

int main(void) {
    long long n, k, s, e;
    if (scanf("%lld %lld %lld %lld", &n, &k, &s, &e) != 4) return 0;   /* n stations, k stations per zone, the start s and the end e are already read */

    /* yahan likho: print the fare: 0 if s == e, else 10 + 15 for every zone boundary crossed (it can pass 2^31 - 1) */

    return 0;
}
