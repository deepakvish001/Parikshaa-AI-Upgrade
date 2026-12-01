#include <stdio.h>

int main(void) {
    long long salem, hosur, trichy;
    if (scanf("%lld %lld %lld", &salem, &hosur, &trichy) != 3) return 0;   /* the 3 salary bills are already read (long long: the total can pass 2^31 - 1) */

    /* yahan likho: add the 3 bills, then print the total (use %lld) */

    return 0;
}
