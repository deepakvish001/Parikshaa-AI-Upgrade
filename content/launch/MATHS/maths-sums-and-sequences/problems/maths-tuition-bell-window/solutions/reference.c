#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* how many rings happen at minutes <= x */
long long rings_up_to(long long s, long long k, long long x) {
    if (x < s) return 0;
    return (x - s) / k + 1;
}

/* the bell rings at s, s+k, s+2k, ... Return the rings in [low, high]. */
long long count_bells(long long s, long long k, long long low, long long high) {
    return rings_up_to(s, k, high) - rings_up_to(s, k, low - 1);
}

int main(void) {
    long long s, k;
    int q;
    if (scanf("%lld %lld %d", &s, &k, &q) != 3) return 0;
    for (int i = 0; i < q; i++) {
        long long low, high;
        scanf("%lld %lld", &low, &high);
        printf("%lld\n", count_bells(s, k, low, high));
    }
    return 0;
}
