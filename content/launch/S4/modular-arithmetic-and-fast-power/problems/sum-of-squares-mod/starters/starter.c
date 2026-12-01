#include <stdio.h>

#define MOD 1000000007LL

long long solve(long long n) {
    /* TODO: return (1*1 + 2*2 + ... + n*n) mod 1000000007. n can be 10^18. */
    return 0;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    for (int i = 0; i < q; i++) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", solve(n));
    }
    return 0;
}
