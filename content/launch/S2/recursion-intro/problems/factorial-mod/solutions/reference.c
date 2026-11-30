#include <stdio.h>

#define MOD 1000000007LL

long long fact_mod(long long n) {
    /* Base case: 0! = 1! = 1. */
    if (n <= 1) return 1;
    /* Leap of faith: fact_mod(n - 1) is (n - 1)! mod MOD. Multiply by n, then take % again. */
    long long rest = fact_mod(n - 1);
    return n * rest % MOD;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", fact_mod(n));
    }
    return 0;
}
