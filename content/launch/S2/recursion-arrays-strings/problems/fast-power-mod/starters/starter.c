#include <stdio.h>

/* Return b^e % m for 0 <= b < m by fast power (recursion, no loop).
   Base case: e == 0. Recursive case: half = fast_pow(b, e / 2, m) ONCE, square it,
   and multiply by b once more if e is odd. Take % m after every product. */
long long fast_pow(long long b, long long e, long long m) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long b, e, m;
        scanf("%lld %lld %lld", &b, &e, &m);
        /* TODO: b can be up to 10^18. Reduce it mod m here, before the call. */
        printf("%lld\n", fast_pow(b, e, m));
    }
    return 0;
}
