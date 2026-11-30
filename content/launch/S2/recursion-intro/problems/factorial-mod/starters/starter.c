#include <stdio.h>

#define MOD 1000000007LL

/* Return n! % MOD, using recursion (no loop). Take % after every multiply.
   Base case: 0! = 1! = 1. Recursive case: use fact_mod(n - 1). */
long long fact_mod(long long n) {
    /* TODO: your code here */
    return 0;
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
