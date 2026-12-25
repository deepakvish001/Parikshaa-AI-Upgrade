#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long same_pairs(long long r, long long c, long long k) {
    long long pairs = 0;
    if (k == 1) pairs += r * (c - 1);
    if (c % k == 0) pairs += c * (r - 1);
    return pairs;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long r, c, k;
        scanf("%lld %lld %lld", &r, &c, &k);
        printf("%lld\n", same_pairs(r, c, k));
    }
    return 0;
}
