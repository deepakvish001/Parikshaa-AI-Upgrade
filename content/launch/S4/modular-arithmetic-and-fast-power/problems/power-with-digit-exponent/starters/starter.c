#include <stdio.h>

#define MOD 1000000007LL

static char b[100005];

long long solve(long long a, const char *exponent) {
    /* TODO: exponent is a string of up to 10^5 digits.
       Return a^exponent mod 1000000007 (with 0^0 = 1). */
    return 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        long long a;
        scanf("%lld %100004s", &a, b);
        printf("%lld\n", solve(a, b));
    }
    return 0;
}
