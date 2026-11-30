#include <stdio.h>

int main(void) {
    long long a, b, m;
    if (scanf("%lld %lld %lld", &a, &b, &m) != 3) return 0;   /* account part, cheque number and bank key are already read (long long: a * b can reach 10^18) */

    /* yahan likho: print (a * b) % m (use %lld) */

    return 0;
}
